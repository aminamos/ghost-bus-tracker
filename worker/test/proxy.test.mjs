import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

// The proxy handler runs without market assembly or storage bindings on
// this path, so a stubbed global fetch can drive it end to end.
function withStubFetch(impl, fn) {
  const original = globalThis.fetch;
  globalThis.fetch = impl;
  return Promise.resolve()
    .then(fn)
    .finally(() => { globalThis.fetch = original; });
}

test("proxy follows a redirect to a sibling subdomain of an allowlisted domain", async () => {
  const seen = [];
  await withStubFetch(async (url) => {
    seen.push(String(url));
    if (seen.length === 1) {
      return new Response(null, {
        status: 302,
        headers: { location: "https://gtfs.metrostlouis.org/RealTime/Trips.pb" },
      });
    }
    return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
  }, async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/tu?city=st-louis"),
      {},
      {},
    );
    assert.equal(res.status, 200);
    assert.deepEqual([...new Uint8Array(await res.arrayBuffer())], [1, 2, 3]);
    assert.equal(seen.length, 2);
  });
});

test("proxy rejects a redirect off the allowlisted domain", async () => {
  await withStubFetch(async () => new Response(null, {
    status: 302,
    headers: { location: "https://evil.example/x.pb" },
  }), async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/tu?city=st-louis"),
      {},
      {},
    );
    assert.equal(res.status, 400);
  });
});

test("proxy follows a redirect to the documented Austin S3 host only", async () => {
  let hits = 0;
  await withStubFetch(async () => {
    hits++;
    if (hits === 1) {
      return new Response(null, {
        status: 302,
        headers: { location: "https://sa-core-blob-storage-us-east-1-fedramp-prod.s3-fips.us-east-1.amazonaws.com/feed.pb?sig=1" },
      });
    }
    return new Response(new Uint8Array([7]), { status: 200 });
  }, async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/vp?city=austin"),
      {},
      {},
    );
    assert.equal(res.status, 200);
  });

  await withStubFetch(async () => new Response(null, {
    status: 302,
    headers: { location: "https://other-bucket.s3.amazonaws.com/feed.pb" },
  }), async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/vp?city=austin"),
      {},
      {},
    );
    assert.equal(res.status, 400);
  });
});

test("proxy blocks redirects to other S3 buckets for S3-hosted feeds", async () => {
  await withStubFetch(async () => new Response(null, {
    status: 302,
    headers: { location: "https://other-bucket.s3.amazonaws.com/feed.pb" },
  }), async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/vp?city=community-transit"),
      {},
      {},
    );
    assert.equal(res.status, 400);
  });
});

test("proxy still rejects a non-allowlisted custom url without fetching", async () => {
  let fetched = false;
  await withStubFetch(async () => {
    fetched = true;
    return new Response(new Uint8Array([9]), { status: 200 });
  }, async () => {
    const res = await worker.fetch(
      new Request("https://example.test/api/live/vp?url=https://evil.example/x.pb"),
      {},
      {},
    );
    assert.equal(res.status, 400);
    assert.equal(fetched, false);
  });
});
