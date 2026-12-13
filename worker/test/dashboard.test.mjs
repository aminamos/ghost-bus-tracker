import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { renderHtml } from "../src/index.js";
import { CITY_PRESETS, getAllCitiesData } from "../src/cities_data.js";

function renderPage() {
  return renderHtml("twin-cities", getAllCitiesData({}));
}

function extractScript(html) {
  const start = html.indexOf("<script>");
  const end = html.lastIndexOf("</script>");
  assert.ok(start >= 0 && end > start, "page has a script block");
  return html.slice(start + "<script>".length, end);
}

test("dashboard script block is not terminated early by its own contents", () => {
  const html = renderPage();
  // Exactly one close tag: the real one. A stray literal close sequence
  // inside the script (e.g. in a comment) makes browsers drop every
  // handler defined after it, including switchCity.
  assert.equal(html.split("</script>").length - 1, 1);
  assert.doesNotThrow(() => new vm.Script(extractScript(html)), "inline script must parse");
});

test("every market preset renders a select button wired to switchCity", () => {
  const html = renderPage();
  for (const p of CITY_PRESETS) {
    assert.ok(html.includes(`data-city="${p.id}"`), `chip for ${p.id}`);
    assert.ok(html.includes(`onclick="switchCity('${p.id}', true)"`), `onclick for ${p.id}`);
  }
});

// Minimal DOM stub recording what switchCity touches.
function makeDom(citiesData) {
  const elements = new Map();
  const el = (id) => {
    if (!elements.has(id)) {
      elements.set(id, {
        id, textContent: "", innerHTML: "", title: "", disabled: false,
        style: {}, dataset: {},
        classList: { toggle() {}, add() {}, remove() {} },
        setAttribute() {}, getAttribute() { return null; },
        appendChild() {}, remove() {},
      });
    }
    return elements.get(id);
  };
  const chips = Object.keys(citiesData).map((id) => ({
    _city: id, attrs: {},
    classList: { toggle(cls, on) { this.lastToggle = [cls, on]; }, add() {}, remove() {} },
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return k === "data-city" ? this._city : null; },
  }));
  const document = {
    getElementById: el,
    querySelectorAll: (sel) => (sel === ".city-chip" ? chips : []),
    querySelector: () => el("header-actions"),
    createElement: () => el("created-" + Math.random()),
    title: "",
  };
  const window = {
    location: new URL("https://example.test/"),
    history: { replaceState() {} },
    addEventListener() {},
  };
  document.addEventListener = () => {};
  return { document, window, chips, el };
}

test("switchCity activates the clicked market chip and retitles the page", () => {
  const script = extractScript(renderPage());
  const citiesData = JSON.parse(
    script.match(/const CITIES_DATA = (\{.*?\});\n/s)[1].replace(/\\u003c/g, "<"),
  );
  const { document, window, chips, el } = makeDom(citiesData);
  const ctx = vm.createContext({
    document, window,
    localStorage: { setItem() {}, getItem: () => null },
    URL, console,
  });
  vm.runInContext(script, ctx);
  assert.equal(typeof ctx.switchCity, "function", "switchCity is defined globally");

  ctx.switchCity("austin");
  const austin = chips.find((c) => c._city === "austin");
  const twin = chips.find((c) => c._city === "twin-cities");
  assert.deepEqual(austin.classList.lastToggle, ["active", true]);
  assert.deepEqual(twin.classList.lastToggle, ["active", false]);
  assert.equal(austin.attrs["aria-selected"], "true");
  assert.match(el("pageTitle").textContent, /Austin/);
  assert.ok(Number(el("kpiScheduled").textContent) >= 0);

  // Hyphenated ids and the previously-working default both resolve.
  ctx.switchCity("champaign-urbana");
  assert.match(el("pageTitle").textContent, /Champaign/);
  ctx.switchCity("twin-cities");
  assert.match(el("pageTitle").textContent, /Minneapolis/);

  // The footer rewrite must keep the agency link's id, or the next
  // switchCity throws on getElementById('footerAgencyLink').
  assert.match(el("footerText").innerHTML, /id="footerAgencyLink"/);
});

function fakeLatest(overrides = {}) {
  return {
    agency: "Test Transit", city: "Test City", transit_system: "Test System",
    region: "Test Region", scan_time: "2026-01-01T00:00:00+00:00",
    ghost_bus_rate_pct: 1.0, overall_on_time_pct: 50.0,
    total_scheduled_trips: 10, total_tracked_vehicles: 5, total_ghost_trips: 1,
    mean_delay_sec: -120.0, median_delay_sec: 0.0,
    delay_distribution: { early: 1, on_time: 1, minor_delay: 0, severe_delay: 0, ghost: 1, canceled: 7 },
    worst_routes_by_ghost: [{
      route_id: "1", route_name: "Route 1", total_trips: 2, tracked_vehicles: 1,
      ghost_trips: 1, ghost_rate_pct: 50.0, on_time_pct: 10.0, avg_delay_sec: -90.0,
    }],
    sample_ghost_trips: [], coverage_details: {},
    ...overrides,
  };
}

test("server render signs negative delays and shows the canceled segment", () => {
  const html = renderHtml("twin-cities", {
    "twin-cities": { latest: fakeLatest(), history: [], icon: "B", website: "https://x" },
  }, true);
  assert.ok(html.includes("-2.0m"), "negative mean delay keeps its minus sign");
  assert.ok(!html.includes("+-2.0m"), "no doubled sign");
  assert.ok(html.includes("-1.5m"), "negative route delay keeps its minus sign");
  assert.ok(html.includes('id="segCanceled"'), "canceled segment rendered");
  assert.ok(html.includes('id="legCanceled"'), "canceled legend rendered");
});

test("switchCity updates the canceled segment width and legend text", () => {
  const script = extractScript(renderPage());
  const citiesData = JSON.parse(
    script.match(/const CITIES_DATA = (\{.*?\});\n/s)[1].replace(/\\u003c/g, "<"),
  );
  const { document, window, el } = makeDom(citiesData);
  const ctx = vm.createContext({
    document, window,
    localStorage: { setItem() {}, getItem: () => null },
    URL, console,
  });
  vm.runInContext(script, ctx);
  ctx.switchCity("twin-cities");
  const latest = citiesData["twin-cities"].latest;
  const d = latest.delay_distribution || {};
  const total = latest.total_scheduled_trips || 1;
  const expectedWidth = `${(((d.canceled || 0) / total) * 100).toFixed(1)}%`;
  assert.equal(el("segCanceled").style.width, expectedWidth);
  assert.ok(el("legCanceled").textContent.startsWith(`${d.canceled || 0} (`));
});

test("overview filters and selection controls update the market table", () => {
  const html = renderHtml("twin-cities", {
    "twin-cities": { latest: fakeLatest(), history: [], icon: "B", website: "https://x" },
    austin: { latest: fakeLatest(), history: [], icon: "A", website: "https://x", live: true },
  }, true);
  const script = extractScript(html);
  const { document, window, el } = makeDom({});
  const ctx = vm.createContext({
    document, window,
    localStorage: { setItem() {}, getItem: () => null },
    URL, console,
  });
  vm.runInContext(script, ctx);

  el("overviewSearch").value = "";
  ctx.overviewSelectLive(true);
  let body = el("overviewTableBody").innerHTML;
  assert.ok(body.includes("austin"), "live market stays visible");
  assert.ok(!body.includes("twin-cities"), "static market hides under live-only");
  assert.equal(el("overviewCount").textContent, "Showing 1 of 2 markets");

  ctx.overviewSelectAll(false);
  assert.equal(el("overviewTableBody").innerHTML, "");
  assert.equal(el("overviewCount").textContent, "Showing 0 of 2 markets");

  el("overviewSearch").value = "austin";
  ctx.overviewSelectAll(true);
  body = el("overviewTableBody").innerHTML;
  assert.ok(body.includes("austin"));
  assert.ok(!body.includes("twin-cities"));
});

test("picking a city narrows the overview to that market", () => {
  const html = renderHtml("twin-cities", {
    "twin-cities": { latest: fakeLatest(), history: [], icon: "B", website: "https://x" },
    austin: { latest: fakeLatest(), history: [], icon: "A", website: "https://x", live: true },
  }, true);
  const script = extractScript(html);
  const { document, window, el } = makeDom({});
  const saved = {};
  const ctx = vm.createContext({
    document, window,
    localStorage: {
      setItem: (k, v) => { saved[k] = v; },
      getItem: (k) => saved[k] ?? null,
    },
    URL, console,
  });
  vm.runInContext(script, ctx);
  el("overviewSearch").value = "";

  ctx.switchCity("austin", true);
  let body = el("overviewTableBody").innerHTML;
  assert.ok(body.includes("austin"), "picked market stays visible");
  assert.ok(!body.includes("twin-cities"), "other markets hide after a pick");
  assert.equal(el("overviewCount").textContent, "Showing 1 of 2 markets");

  ctx.overviewSelectAll(true);
  body = el("overviewTableBody").innerHTML;
  assert.ok(body.includes("austin") && body.includes("twin-cities"), "All restores every market");
  assert.equal(el("overviewCount").textContent, "Showing 2 of 2 markets");
});

test("trend chart renders points and an empty state", () => {
  const script = extractScript(renderPage());
  const { document, window, el } = makeDom({});
  const ctx = vm.createContext({
    document, window,
    localStorage: { setItem() {}, getItem: () => null },
    URL, console,
  });
  vm.runInContext(script, ctx);
  assert.equal(typeof ctx.renderTrendChart, "function");

  ctx.renderTrendChart([
    { scan_time: "2026-01-01T01:00:00+00:00", ghost_bus_rate_pct: 5, overall_on_time_pct: 60 },
    { scan_time: "2026-01-01T02:00:00+00:00", ghost_bus_rate_pct: 10, overall_on_time_pct: 50 },
  ]);
  assert.ok(el("chartContainer").innerHTML.includes("<svg"));
  assert.ok(el("chartContainer").innerHTML.includes("10%"));

  ctx.renderTrendChart([]);
  assert.ok(el("chartContainer").innerHTML.includes("No historical scans"));
});

test("server render shows No Data and N/A rates for an empty feed", () => {
  const html = renderHtml("twin-cities", {
    "twin-cities": {
      latest: fakeLatest({
        total_scheduled_trips: 0, total_ghost_trips: 0,
        ghost_bus_rate_pct: null, vehicle_tracking_rate_pct: null,
        overall_on_time_pct: null, mean_delay_sec: null, median_delay_sec: null,
        delay_distribution: { early: 0, on_time: 0, minor_delay: 0, severe_delay: 0, ghost: 0, canceled: 0 },
        worst_routes_by_ghost: [],
      }),
      history: [], icon: "B", website: "https://x",
    },
  }, true);
  assert.ok(html.includes("No Data (No Scheduled Trips)"), "badge shows No Data");
  assert.ok(html.includes('id="kpiGhostRate">N/A<'), "ghost KPI shows N/A");
  assert.ok(html.includes('id="kpiOnTime">N/A<'), "on-time KPI shows N/A");
  assert.ok(html.includes("no trips with delay data"), "on-time desc explains the null");
  assert.ok(!html.includes(">0%<"), "no false zero percent KPI");
});

test("server render shows N/A when no delay data exists", () => {
  const html = renderHtml("twin-cities", {
    "twin-cities": { latest: fakeLatest({ mean_delay_sec: null, median_delay_sec: null }), history: [], icon: "B", website: "https://x" },
  }, true);
  assert.ok(html.includes('id="kpiMeanDelay">N/A<'), "mean delay KPI shows N/A");
});
