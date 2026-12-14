/**
 * Cloudflare Worker for Ghost Bus Tracker
 * Automated public transit reliability, schedule adherence, and ghost bus monitoring.
 * Supports multi-city transit markets: Minneapolis–Saint Paul (Metro Transit),
 * San Francisco (SFMTA Muni), Chicago (CTA), Boston (MBTA), New York City (MTA).
 */

import { DEFAULT_LATEST, DEFAULT_HISTORY } from "./snapshot_data.js";
import {
  CITY_PRESETS,
  CITY_ALIASES,
  CITY_FEED_URLS,
  normalizeCityKey,
  lookupCityKey,
  getAllCitiesData,
} from "./cities_data.js";
import {
  GLOBAL_TRANSIT_CATALOG,
  searchGlobalCatalog,
} from "./mobility_catalog.js";
import {
  scanAllMarkets,
  persistSnapshot,
  getScanPreset,
} from "./scan.js";
import {
  buildArchiveFiles,
  commitFilesToGitHub,
} from "./github_archive.js";

// Daily cron (wrangler.jsonc triggers.crons) that commits Worker snapshots
// back to the GitHub repo, replacing the retired GitHub Actions scrapers.
const ARCHIVE_CRON = "17 7 * * *";

const DATA_BASE =
  "https://raw.githubusercontent.com/aminamos/ghost-bus-tracker/main/data";
const UPSTREAM_CACHE_TTL = 300; // git-scraping workflow commits every 30 min

// Hosts the live proxy may fetch. A ?url= outside this set gets a 400.
// Derived from the canonical per-market feed URLs (CITY_FEED_URLS).
function allowedProxyHost(host) {
  const allowed = new Set(
    Object.values(CITY_FEED_URLS).flatMap(({ vp, tu }) => {
      const hosts = [];
      try { hosts.push(new URL(vp).hostname.toLowerCase()); } catch { /* skip */ }
      try { hosts.push(new URL(tu).hostname.toLowerCase()); } catch { /* skip */ }
      return hosts;
    })
  );
  return allowed.has(String(host || "").toLowerCase());
}

// Escape feed-derived values before interpolating them into HTML.
function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Serve the freshest committed snapshot from the repo, cached at the edge via
// Cache API under a fixed internal key (TTL: UPSTREAM_CACHE_TTL).
// Returns { data, stale }: stale is true when serving bundled fallback data.
async function fetchSnapshot(file, fallback, ctx, fresh = false) {
  const cache = caches.default;
  const cacheKey = new Request(`https://gbt-cache.internal/${file}`, { method: "GET" });
  const upstreamUrl = fresh
    ? `${DATA_BASE}/${file}?_=${Date.now()}`
    : `${DATA_BASE}/${file}`;

  if (!fresh) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return { data: await hit.json(), stale: false };
    } catch {
      // Cache read failed, continue to upstream.
    }
  }

  try {
    const res = await fetch(upstreamUrl, {
      headers: { "User-Agent": "GhostBusTracker-Worker/0.1.0" },
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const body = await res.text();
    const data = JSON.parse(body);
    const toStore = new Response(body, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": `public, max-age=${UPSTREAM_CACHE_TTL}`,
      },
    });
    const put = cache.put(cacheKey, toStore).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(put);
    else await put;
    return { data, stale: false };
  } catch {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return { data: await hit.json(), stale: true };
    } catch {
      // ignore, use bundled fallback
    }
    return { data: fallback, stale: true };
  }
}

// Latest snapshot per market: R2 (written by the scheduled scan) first,
// frozen GitHub archive as fallback. Returns { data, live }: live is true
// only for Worker-store data. Results are edge-cached like GitHub reads.
async function fetchMarketLatest(marketId, env, ctx, fresh = false) {
  const cache = caches.default;
  const cacheKey = new Request(`https://gbt-cache.internal/store/latest/${marketId}.json`, { method: "GET" });

  if (!fresh) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return await hit.json();
    } catch {
      // Cache read failed, continue to storage.
    }
  }

  const cacheResult = (result) => {
    const put = cache.put(
      cacheKey,
      new Response(JSON.stringify(result), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${UPSTREAM_CACHE_TTL}`,
        },
      })
    ).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(put);
  };

  if (env && env.SNAPSHOT_BUCKET) {
    try {
      const obj = await env.SNAPSHOT_BUCKET.get(`snapshots/${marketId}/latest.json`);
      if (obj) {
        const result = { data: JSON.parse(await obj.text()), live: true };
        cacheResult(result);
        return result;
      }
    } catch {
      // R2 read failed, fall through to GitHub.
    }
  }

  const gh = await fetchSnapshot(`latest/${marketId}.json`, null, ctx, fresh);
  if (gh.data) {
    const result = { data: gh.data, live: false };
    cacheResult(result);
    return result;
  }
  return { data: null, live: false };
}

// Full per-market history series: D1 (written by the scheduled scan) first,
// frozen GitHub archive as fallback.
async function fetchMarketHistory(marketId, env, ctx, fresh = false, limit = null) {
  const cache = caches.default;
  const cacheKey = new Request(`https://gbt-cache.internal/store/history/${marketId}${limit ? `@${limit}` : ""}.json`, { method: "GET" });

  if (!fresh) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return await hit.json();
    } catch {
      // Cache read failed, continue to storage.
    }
  }

  const cacheResult = (result) => {
    const put = cache.put(
      cacheKey,
      new Response(JSON.stringify(result), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${UPSTREAM_CACHE_TTL}`,
        },
      })
    ).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(put);
  };

  if (env && env.HISTORY_DB) {
    try {
      const columns =
        "scan_time, ghost_bus_rate_pct, overall_on_time_pct, " +
        "total_scheduled_trips, total_tracked_vehicles, total_ghost_trips, " +
        "mean_delay_sec, agency, city, transit_system, source ";
      const rows = limit
        ? await env.HISTORY_DB.prepare(
            `SELECT ${columns}FROM scans WHERE market_id = ? ORDER BY scan_time DESC LIMIT ?`
          ).bind(marketId, limit).all()
        : await env.HISTORY_DB.prepare(
            `SELECT ${columns}FROM scans WHERE market_id = ? ORDER BY scan_time ASC`
          ).bind(marketId).all();
      if (rows.results && rows.results.length > 0) {
        const result = { data: limit ? [...rows.results].reverse() : rows.results, live: true };
        cacheResult(result);
        return result;
      }
    } catch {
      // D1 read failed, fall through to GitHub.
    }
  }

  const gh = await fetchSnapshot(`history/${marketId}.json`, null, ctx, fresh);
  if (gh.data) {
    const result = { data: gh.data, live: false };
    cacheResult(result);
    return result;
  }
  return { data: null, live: false };
}

// Live markets only: R2/D1-backed latest + history per market, read fresh.
async function collectLiveMarkets(env, ctx) {
  const markets = [];
  await Promise.all(
    CITY_PRESETS.map(async (cp) => {
      const [latestRes, historyRes] = await Promise.all([
        fetchMarketLatest(cp.id, env, ctx, true),
        fetchMarketHistory(cp.id, env, ctx, true),
      ]);
      if (latestRes.live && latestRes.data) {
        markets.push({ id: cp.id, latest: latestRes.data, history: historyRes.data || [] });
      }
    })
  );
  return markets.sort((a, b) => a.id.localeCompare(b.id));
}

// Commit the current live snapshots to GitHub (data/*.json + RELIABILITY*.md).
async function runGitHubArchive(env, ctx) {
  const markets = await collectLiveMarkets(env, ctx);
  const files = buildArchiveFiles(markets);
  const scanTime = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  const result = await commitFilesToGitHub({
    token: env?.GITHUB_TOKEN,
    repo: env?.GITHUB_REPO || undefined,
    branch: env?.GITHUB_BRANCH || undefined,
    files,
    message: `Daily Worker snapshot archive: ${scanTime} [skip ci]`,
  });
  return { ...result, markets: markets.map((m) => m.id) };
}

async function invalidateMarketCache(marketId) {
  try {
    const cache = caches.default;
    await Promise.all([
      cache.delete(`https://gbt-cache.internal/store/latest/${marketId}.json`),
      cache.delete(`https://gbt-cache.internal/store/history/${marketId}.json`),
      cache.delete(`https://gbt-cache.internal/store/history/${marketId}@500.json`),
    ]);
  } catch {
    // Best effort; TTL expiry covers a failed invalidation.
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export function renderHtml(activeKey, allCities, cityIsLive = (activeKey === "twin-cities")) {
  const cityData = allCities[activeKey] || allCities["twin-cities"];
  const latest = cityData.latest;
  const history = cityData.history || [];
  const staticNote = cityIsLive ? "" : `<div id="staticNote" style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-muted);">Static snapshot for this market (no live scan ingested yet).</div>`;
  const isHealthy = latest.ghost_bus_rate_pct != null && latest.ghost_bus_rate_pct < 5.0;
  const isElevated = latest.ghost_bus_rate_pct != null && latest.ghost_bus_rate_pct < 15.0;
  const statusBadge = latest.ghost_bus_rate_pct == null
    ? `<span class="badge badge-info" id="statusBadge">⚪ No Data (No Scheduled Trips)</span>`
    : isHealthy
    ? `<span class="badge badge-success" id="statusBadge">🟢 Healthy (&lt;5% Ghosts)</span>`
    : isElevated
    ? `<span class="badge badge-warning" id="statusBadge">🟡 Elevated Ghosts (${esc(latest.ghost_bus_rate_pct)}%)</span>`
    : `<span class="badge badge-danger" id="statusBadge">🔴 Critical Ghosting (${esc(latest.ghost_bus_rate_pct)}%)</span>`;

  const dist = latest.delay_distribution || {};
  const totalTrips = latest.total_scheduled_trips || 1;
  const pct = (n) => ((n / totalTrips) * 100).toFixed(1);
  const cov = latest.coverage_details || {};
  const meanDelayLabel = latest.mean_delay_sec == null ? "N/A" : `${latest.mean_delay_sec >= 0 ? "+" : "-"}${(Math.abs(latest.mean_delay_sec) / 60.0).toFixed(1)}m`;
  const meanDelayDesc = latest.mean_delay_sec == null ? "no delay data in current snapshot" : `${latest.mean_delay_sec >= 0 ? "+" : "-"}${Math.abs(latest.mean_delay_sec)}s average delay`;
  const delayN = (dist.early || 0) + (dist.on_time || 0) + (dist.minor_delay || 0) + (dist.severe_delay || 0);
  const ghostLabel = latest.ghost_bus_rate_pct == null ? "N/A" : `${latest.ghost_bus_rate_pct}%`;
  const ghostDesc = latest.ghost_bus_rate_pct == null ? "no scheduled trips in feed window" : `${latest.total_ghost_trips} missing or dropped runs`;
  const onTimeLabel = latest.overall_on_time_pct == null ? "N/A" : `${latest.overall_on_time_pct}%`;
  const onTimeDesc = latest.overall_on_time_pct == null ? "no trips with delay data" : delayN < 10 ? `Departures within -1m to +5m · based on ${delayN} trips` : "Departures within -1m to +5m";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title id="pageTitle">Ghost Bus Tracker | ${esc(latest.transit_system)} — ${esc(latest.city)}</title>
  <meta name="description" content="Automated transit reliability, schedule adherence, and ghost bus tracking for ${esc(latest.transit_system)} in ${esc(latest.city)}.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #090d16;
      --card: #111827;
      --card-border: rgba(255, 255, 255, 0.08);
      --card-hover: rgba(255, 255, 255, 0.12);
      --text: #f3f4f6;
      --text-muted: #9ca3af;
      --primary: #3b82f6;
      --success: #10b981;
      --warning: #f59e0b;
      --danger: #ef4444;
      --ghost: #ec4899;
      --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.5;
      padding: 1.5rem 1rem 3rem;
      min-height: 100vh;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    
    /* Market Selector Bar */
    .market-selector-container {
      background: rgba(17, 24, 39, 0.7);
      border: 1px solid var(--card-border);
      border-radius: 14px;
      padding: 0.75rem 1rem;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .market-selector-label {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      white-space: nowrap;
    }
    .market-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }
    .city-chip {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--card-border);
      color: #cbd5e1;
      padding: 0.4rem 0.8rem;
      border-radius: 9999px;
      font-size: 0.825rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: all 0.2s ease;
      font-family: inherit;
      user-select: none;
    }
    .city-chip:hover {
      background: rgba(255, 255, 255, 0.09);
      border-color: rgba(255, 255, 255, 0.2);
      color: #fff;
    }
    .city-chip.active {
      background: rgba(59, 130, 246, 0.25);
      border-color: #3b82f6;
      color: #93c5fd;
      box-shadow: 0 0 12px rgba(59, 130, 246, 0.35);
    }
    .city-chip .chip-icon { font-size: 1rem; }

    header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1.5rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--card-border);
      margin-bottom: 2rem;
    }
    .brand { display: flex; align-items: flex-start; gap: 1rem; }
    .brand-icon {
      font-size: 2.25rem;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(236, 72, 153, 0.2));
      border: 1px solid rgba(255, 255, 255, 0.1);
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      flex-shrink: 0;
    }
    h1 { font-size: 1.75rem; font-weight: 800; letter-spacing: -0.025em; }
    .subtitle { color: var(--text-muted); font-size: 0.925rem; margin-top: 0.25rem; }
    .header-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.6rem;
    }
    .header-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.25rem 0.65rem;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--card-border);
      color: #cbd5e1;
    }
    .header-pill strong { color: #f1f5f9; font-weight: 700; }
    .header-pill.accent {
      background: rgba(59, 130, 246, 0.15);
      border-color: rgba(59, 130, 246, 0.35);
      color: #93c5fd;
    }
    .header-actions { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem 0.9rem;
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 600;
      border: 1px solid transparent;
    }
    .badge-success { background: rgba(16, 185, 129, 0.15); color: #34d399; border-color: rgba(16, 185, 129, 0.3); }
    .badge-warning { background: rgba(245, 158, 11, 0.15); color: #fbbf24; border-color: rgba(245, 158, 11, 0.3); }
    .badge-danger { background: rgba(239, 68, 68, 0.15); color: #f87171; border-color: rgba(239, 68, 68, 0.3); }
    .badge-info { background: rgba(59, 130, 246, 0.15); color: #93c5fd; border-color: rgba(59, 130, 246, 0.3); }
    .catalog-filter-btn {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--card-border);
      color: #94a3b8;
      padding: 0.35rem 0.75rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }
    .catalog-filter-btn:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .catalog-filter-btn.active {
      background: rgba(59, 130, 246, 0.2);
      border-color: #3b82f6;
      color: #93c5fd;
    }
    .btn {
      background: var(--card);
      border: 1px solid var(--card-border);
      color: var(--text);
      padding: 0.5rem 1rem;
      border-radius: 10px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.2s ease;
      text-decoration: none;
      font-family: inherit;
    }
    .btn:hover { background: var(--card-hover); border-color: rgba(255, 255, 255, 0.2); }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .kpi-card {
      background: var(--card);
      border: 1px solid var(--card-border);
      padding: 1.25rem;
      border-radius: 16px;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s ease;
    }
    .kpi-title { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem; }
    .kpi-value { font-size: 2rem; font-weight: 800; font-family: var(--font-mono); }
    .kpi-desc { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.35rem; }
    .text-ghost { color: var(--ghost); }
    .text-success { color: var(--success); }
    .text-warning { color: var(--warning); }
    .text-primary { color: var(--primary); }

    .card {
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 16px;
      padding: 1.5rem;
      margin-bottom: 2rem;
    }
    .card-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
    
    /* Distribution Bar */
    .dist-bar {
      display: flex;
      height: 24px;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 1rem;
      background: rgba(255, 255, 255, 0.05);
    }
    .dist-seg { height: 100%; transition: width 0.4s ease; }
    .bg-ontime { background: #10b981; }
    .bg-early { background: #3b82f6; }
    .bg-minor { background: #f59e0b; }
    .bg-severe { background: #ef4444; }
    .bg-ghost { background: #ec4899; }
    .bg-canceled { background: #6b7280; }

    .dist-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 1.25rem;
      font-size: 0.85rem;
    }
    .legend-item { display: flex; align-items: center; gap: 0.5rem; }
    .legend-dot { width: 10px; height: 10px; border-radius: 50%; }

    /* Trend Chart */
    .chart-container {
      width: 100%;
      height: 220px;
      position: relative;
    }
    svg.trend-chart {
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    /* Tables */
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; text-align: left; }
    th {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--card-border);
      color: var(--text-muted);
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    td { padding: 0.85rem 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.04); }
    tr:hover td { background: rgba(255, 255, 255, 0.02); }
    .route-pill {
      background: rgba(59, 130, 246, 0.15);
      color: #93c5fd;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
      font-weight: 700;
      font-family: var(--font-mono);
      font-size: 0.85rem;
    }
    .search-box {
      width: 100%;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid var(--card-border);
      color: var(--text);
      padding: 0.65rem 1rem;
      border-radius: 10px;
      font-size: 0.9rem;
      margin-bottom: 1rem;
      outline: none;
    }
    .search-box:focus { border-color: var(--primary); }

    footer {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
      padding-top: 2rem;
      border-top: 1px solid var(--card-border);
      margin-top: 2rem;
    }
    footer a { color: var(--primary); text-decoration: none; }
    footer a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="container">
    <!-- Market Selector Bar -->
    <div class="market-selector-container">
      <span class="market-selector-label">📍 Select Transit Market:</span>
      <div class="market-chips" role="tablist" aria-label="Transit Market Selector">
        ${CITY_PRESETS.map((cp) => `
          <button
            class="city-chip ${cp.id === activeKey ? 'active' : ''}"
            data-city="${cp.id}"
            onclick="switchCity('${cp.id}', true)"
            role="tab"
            aria-selected="${cp.id === activeKey ? 'true' : 'false'}"
          >
            <span class="chip-icon">${cp.icon}</span>
            <span>${esc(cp.shortName)} (${esc(cp.agency.split(' ')[0])})</span>
          </button>
        `).join("")}
      </div>
    </div>

    <header>
      <div class="brand">
        <div class="brand-icon" id="brandIcon">${esc(cityData.icon || "🚌")}</div>
        <div>
          <div style="display: flex; align-items: baseline; gap: 0.65rem; flex-wrap: wrap;">
            <h1>Ghost Bus Tracker</h1>
            <span class="header-pill accent" id="headerCityPill" style="font-size: 0.8rem;">📍 ${esc(latest.city)}</span>
          </div>
          <div class="subtitle" id="subtitleText">
            Automated Transit Reliability &amp; Ghost Bus Detection for <strong>${esc(latest.transit_system)}</strong> in <strong>${esc(latest.city)}</strong>
          </div>
          <div class="header-pills">
            <span class="header-pill" id="pillCity">🏙️ <strong>City:</strong> ${esc(latest.city)}</span>
            <span class="header-pill" id="pillSystem">🚍 <strong>Transit System:</strong> ${esc(latest.transit_system)}</span>
            <span class="header-pill" id="pillCoverage">🗺️ <strong>Coverage:</strong> ${esc(latest.region)}</span>
            <span class="header-pill" id="pillModes">🚊 <strong>Modes:</strong> ${esc(cov.modes || "Bus, Light Rail & Rapid Transit")}</span>
          </div>
        </div>
      </div>
      <div class="header-actions">
        <div id="badgeContainer">${statusBadge}</div>
        <button class="btn" id="refreshBtn" onclick="fetchLiveMetrics()"${cityIsLive ? "" : ' disabled title="No live scan ingested for this market yet"'}>🔄 Refresh Feed</button>
        <a class="btn" id="apiLink" href="/api/latest?city=${esc(activeKey)}" target="_blank">⚡ JSON API</a>
        ${staticNote}
      </div>
    </header>

    <!-- KPI Grid -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">Ghost Bus Rate</div>
        <div class="kpi-value text-ghost" id="kpiGhostRate">${esc(ghostLabel)}</div>
        <div class="kpi-desc" id="kpiGhostDesc">${esc(ghostDesc)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">On-Time Adherence</div>
        <div class="kpi-value text-success" id="kpiOnTime">${esc(onTimeLabel)}</div>
        <div class="kpi-desc" id="kpiOnTimeDesc">${esc(onTimeDesc)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Active GPS Fleet</div>
        <div class="kpi-value text-primary" id="kpiFleet">${esc(latest.total_tracked_vehicles)}</div>
        <div class="kpi-desc">Transponders reporting live coordinates</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Scheduled Runs</div>
        <div class="kpi-value" id="kpiScheduled">${esc(latest.total_scheduled_trips)}</div>
        <div class="kpi-desc">Total active service runs scheduled</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Mean Schedule Deviation</div>
        <div class="kpi-value text-warning" id="kpiMeanDelay">${esc(meanDelayLabel)}</div>
        <div class="kpi-desc" id="kpiMeanDelayDesc">${esc(meanDelayDesc)}</div>
      </div>
    </div>

    <!-- All Markets Overview (merged view with multi-city filter) -->
    <div class="card" id="overviewCard">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.75rem;">
        <div class="card-title" style="margin-bottom:0;">🌐 All Markets Overview</div>
        <span class="badge badge-info" style="font-size:0.75rem;" id="overviewCount"></span>
      </div>
      <div style="display:flex; gap:0.5rem; margin-bottom:1rem; flex-wrap:wrap;">
        <input type="text" id="overviewSearch" class="search-box" style="margin-bottom:0; flex:1; min-width:240px;" placeholder="Filter markets (e.g. Chicago, MTA, Canada)..." oninput="renderOverview()">
        <div style="display:flex; gap:0.35rem; align-items:center;">
          <button class="catalog-filter-btn" onclick="overviewSelectAll(true)">All</button>
          <button class="catalog-filter-btn" onclick="overviewSelectAll(false)">None</button>
          <button class="catalog-filter-btn" onclick="overviewSelectLive(true)">Live only</button>
        </div>
      </div>
      <div class="table-container" style="max-height: 480px; overflow-y: auto;">
        <table id="overviewTable">
          <thead>
            <tr>
              <th></th>
              <th>Market</th>
              <th>Ghost %</th>
              <th>On-Time %</th>
              <th>Scheduled</th>
              <th>Fleet</th>
              <th>Mean Delay</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody id="overviewTableBody">
          </tbody>
        </table>
      </div>
      <div style="margin-top:0.5rem; font-size:0.8rem; color:var(--text-muted);">Uncheck markets to hide them. Click a market name to open its dashboard. Deep-link a selection with <code>?cities=boston,philly</code>.</div>
    </div>
    <div class="card">
      <div class="card-title">⏱️ Schedule Adherence &amp; Delay Breakdown</div>
      <div class="dist-bar" id="distBar">
        <div class="dist-seg bg-ontime" id="segOnTime" style="width: ${pct(dist.on_time || 0)}%" title="On-Time"></div>
        <div class="dist-seg bg-early" id="segEarly" style="width: ${pct(dist.early || 0)}%" title="Early"></div>
        <div class="dist-seg bg-minor" id="segMinor" style="width: ${pct(dist.minor_delay || 0)}%" title="Minor Delay"></div>
        <div class="dist-seg bg-severe" id="segSevere" style="width: ${pct(dist.severe_delay || 0)}%" title="Severe Delay"></div>
        <div class="dist-seg bg-ghost" id="segGhost" style="width: ${pct(dist.ghost || 0)}%" title="Ghost/Missing"></div>
        <div class="dist-seg bg-canceled" id="segCanceled" style="width: ${pct(dist.canceled || 0)}%" title="Agency Canceled"></div>
      </div>
      <div class="dist-legend">
        <div class="legend-item"><span class="legend-dot bg-ontime"></span> On-Time: <strong id="legOnTime">${esc(dist.on_time || 0)} (${pct(dist.on_time || 0)}%)</strong></div>
        <div class="legend-item"><span class="legend-dot bg-early"></span> Early (&gt;1m): <strong id="legEarly">${esc(dist.early || 0)} (${pct(dist.early || 0)}%)</strong></div>
        <div class="legend-item"><span class="legend-dot bg-minor"></span> Minor Delay (+5-15m): <strong id="legMinor">${esc(dist.minor_delay || 0)} (${pct(dist.minor_delay || 0)}%)</strong></div>
        <div class="legend-item"><span class="legend-dot bg-severe"></span> Severe Delay (&gt;15m): <strong id="legSevere">${esc(dist.severe_delay || 0)} (${pct(dist.severe_delay || 0)}%)</strong></div>
        <div class="legend-item"><span class="legend-dot bg-ghost"></span> Ghost / Missing: <strong id="legGhost">${esc(dist.ghost || 0)} (${pct(dist.ghost || 0)}%)</strong></div>
        <div class="legend-item"><span class="legend-dot bg-canceled"></span> Canceled: <strong id="legCanceled">${esc(dist.canceled || 0)} (${pct(dist.canceled || 0)}%)</strong></div>
      </div>
    </div>

    <!-- Trend Chart Card -->
    <div class="card">
      <div class="card-title">📈 Ghost Bus Rate &amp; Reliability History (Recent Scans)</div>
      <div class="chart-container" id="chartContainer">
        <!-- SVG Trend Chart rendered here -->
      </div>
    </div>

    <!-- Worst Routes Table -->
    <div class="card">
      <div class="card-title">🚨 Worst Routes by Ghost Bus Rate</div>
      <input type="text" id="routeSearch" class="search-box" placeholder="Filter by route ID or name..." onkeyup="filterRoutes()">
      <div class="table-container">
        <table id="routesTable">
          <thead>
            <tr>
              <th>Route</th>
              <th>Total Runs</th>
              <th>Tracked Fleet</th>
              <th>Ghost Runs</th>
              <th>Ghost Rate</th>
              <th>On-Time %</th>
              <th>Avg Delay</th>
            </tr>
          </thead>
          <tbody id="routesTableBody">
            ${(latest.worst_routes_by_ghost || []).map((r) => `
              <tr>
                <td><span class="route-pill">${esc(r.route_name || r.route_id)}</span></td>
                <td>${esc(r.total_trips)}</td>
                <td>${esc(r.tracked_vehicles)}</td>
                <td><strong class="text-ghost">${esc(r.ghost_trips)}</strong></td>
                <td><strong class="text-ghost">${esc(r.ghost_rate_pct)}%</strong></td>
                <td>${esc(r.on_time_pct)}%</td>
                <td>${r.avg_delay_sec == null ? "N/A" : `${r.avg_delay_sec >= 0 ? "+" : "-"}${(Math.abs(r.avg_delay_sec) / 60.0).toFixed(1)}m`}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Active Ghost Trips Log -->
    <div class="card">
      <div class="card-title">👻 Confirmed Ghost Runs (Active Feed Diagnostics)</div>
      <div class="table-container">
        <table id="ghostTripsTable">
          <thead>
            <tr>
              <th>Trip ID</th>
              <th>Route</th>
              <th>Scheduled Time</th>
              <th>Status</th>
              <th>Diagnostic Reason</th>
            </tr>
          </thead>
          <tbody id="ghostTripsBody">
            ${(latest.sample_ghost_trips || []).slice(0, 10).map((g) => `
              <tr>
                <td><code style="font-family: var(--font-mono); color: #93c5fd;">${esc(g.trip_id)}</code></td>
                <td>Route ${esc(g.route_id)}</td>
                <td>${esc(g.start_time || "N/A")}</td>
                <td><span class="badge badge-warning">${esc(g.status)}</span></td>
                <td style="color: #fca5a5;">${esc(g.reason)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Transit System & Regional Coverage Details -->
    <div class="card" style="background: rgba(17, 24, 39, 0.7); border: 1px solid var(--card-border);">
      <div class="card-title">📍 Transit System &amp; Regional Coverage</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; font-size: 0.875rem;" id="coverageGrid">
        <div>
          <div style="font-weight: 700; color: #f1f5f9; margin-bottom: 0.35rem;">🚍 Transit System &amp; Agency</div>
          <div style="color: var(--text); font-weight: 600;" id="covAgency">${esc(latest.transit_system)}</div>
          <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;" id="covAgencyDesc">${esc(cov.agency_desc || latest.agency)}</div>
        </div>
        <div>
          <div style="font-weight: 700; color: #f1f5f9; margin-bottom: 0.35rem;">🏙️ Primary Cities &amp; Jurisdiction</div>
          <div style="color: var(--text); font-weight: 600;" id="covJurisdiction">${esc(latest.city)}</div>
          <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;" id="covJurisdictionDesc">${esc(cov.jurisdiction_desc || latest.region)}</div>
        </div>
        <div>
          <div style="font-weight: 700; color: #f1f5f9; margin-bottom: 0.35rem;">🚊 Transit Network Modes</div>
          <div style="color: var(--text); font-weight: 600;" id="covModes">${esc(cov.modes || "Bus, Rail & Rapid Transit")}</div>
          <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;" id="covModesDesc">${esc(cov.modes_desc || "Transit services in metropolitan area")}</div>
        </div>
        <div>
          <div style="font-weight: 700; color: #f1f5f9; margin-bottom: 0.35rem;">📡 Real-Time Data Protocol</div>
          <div style="color: var(--text); font-weight: 600;" id="covProtocol">${esc(cov.protocol || "GTFS Realtime (GTFS-RT)")}</div>
          <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;" id="covProtocolDesc">${esc(cov.protocol_desc || "VehiclePositions & TripUpdates protobuf feeds")}</div>
        </div>
        <div>
          <div style="font-weight: 700; color: #f1f5f9; margin-bottom: 0.35rem;">🏙️ Multi-City Presets &amp; Origin</div>
          <div style="color: var(--text); font-weight: 600;" id="covPresetTitle">${esc(cov.preset_info || "Multi-City Presets")}</div>
          <div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem;" id="covPresetDesc">${esc(cov.preset_info_desc || "CLI presets available for mpls, sf, chicago, boston, nyc.")}</div>
        </div>
      </div>
    </div>

    <!-- Global Transit Feeds Explorer (MobilityDatabase Catalog) -->
    <div class="card" id="catalogCard">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.75rem;">
        <div class="card-title" style="margin-bottom:0;">🌐 Global Transit Feeds Explorer (MobilityDatabase Catalog)</div>
        <span class="badge badge-info" style="font-size:0.75rem;">Curated sample from the 990+ feed MobilityDatabase</span>
      </div>
      <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">
        Explore official GTFS Realtime feeds across North America, Europe, Latin America, and Australasia from a curated sample of the verified open MobilityDatabase catalog (full catalog holds 990+ feeds; this explorer bundles a subset for instant search).
      </p>
      <div style="display:flex; gap:0.5rem; margin-bottom:1rem; flex-wrap:wrap;">
        <input type="text" id="catalogSearch" class="search-box" style="margin-bottom:0; flex:1; min-width:240px;" placeholder="Filter by provider, city, country, or feed type (e.g. Broward, Carcassonne, France, Spain, DART, Dublin)..." oninput="filterGlobalCatalog()">
        <div style="display:flex; gap:0.35rem; align-items:center; flex-wrap:wrap;">
          <button class="catalog-filter-btn active" onclick="setCatalogFilter('all', this)">All</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('USA', this)">🇺🇸 USA</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('France', this)">🇫🇷 France</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('Spain', this)">🇪🇸 Spain</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('Brazil', this)">🇧🇷 Brazil</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('Canada', this)">🇨🇦 Canada</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('UK', this)">🇬🇧 UK</button>
          <button class="catalog-filter-btn" onclick="setCatalogFilter('Australia', this)">🇦🇺 Australia</button>
        </div>
      </div>
      <div class="table-container" style="max-height: 480px; overflow-y: auto;">
        <table id="catalogTable">
          <thead>
            <tr>
              <th>Transit Provider / Agency</th>
              <th>Location</th>
              <th>Feed Name &amp; Entities</th>
              <th>Access Protocol</th>
              <th>Real-Time Endpoints</th>
            </tr>
          </thead>
          <tbody id="catalogTableBody">
            <!-- Rendered dynamically by client JS -->
          </tbody>
        </table>
      </div>
      <div style="margin-top:0.75rem; display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:var(--text-muted); flex-wrap:wrap; gap:0.5rem;">
        <span id="catalogCount">Loading feeds...</span>
        <span>Source: <a href="https://mobilitydatabase.org" target="_blank" rel="noopener">MobilityDatabase (MobilityData)</a> • Edge API: <a href="/api/catalog" target="_blank">/api/catalog</a></span>
      </div>
    </div>

    <footer>
      <p id="footerText">Tracking <strong>${esc(latest.transit_system)}</strong> • Serving <strong>${esc(latest.city)}</strong> (${esc(latest.region)}) • Powered by Cloudflare Workers &amp; Git-Scraping • <a href="https://github.com/aminamos/ghost-bus-tracker" target="_blank" rel="noopener">GitHub Repository</a> • <a href="${esc(cityData.website || 'https://www.metrotransit.org')}" target="_blank" rel="noopener" id="footerAgencyLink">${esc(latest.transit_system)} Official Site</a></p>
      <p style="margin-top: 0.5rem; font-size: 0.8rem;">GTFS-RT Feed Snapshot Time: <code id="footerScanTime">${esc(latest.scan_time)}</code></p>
    </footer>
  </div>

  <script>
    // Embedded client data for instant, zero-latency market switching.
    // "<" is escaped so feed values cannot break out of the script block.
    const CITIES_DATA = ${JSON.stringify(allCities).replace(/</g, "\\u003c")};
    const CITY_ALIASES = ${JSON.stringify(CITY_ALIASES).replace(/</g, "\\u003c")};
    const GLOBAL_CATALOG = ${JSON.stringify(GLOBAL_TRANSIT_CATALOG).replace(/</g, "\\u003c")};
    let currentCityKey = "${activeKey}";
    let activeCatalogCountry = 'all';

    function setCatalogFilter(country, btn) {
      activeCatalogCountry = country;
      document.querySelectorAll('.catalog-filter-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      filterGlobalCatalog();
    }

    function filterGlobalCatalog() {
      const input = document.getElementById('catalogSearch');
      const q = (input ? input.value : '').toLowerCase().trim();
      const tbody = document.getElementById('catalogTableBody');
      const countEl = document.getElementById('catalogCount');
      if (!tbody) return;

      const filtered = GLOBAL_CATALOG.filter(f => {
        const matchesCountry = activeCatalogCountry === 'all' || f.country.toLowerCase() === activeCatalogCountry.toLowerCase();
        if (!matchesCountry) return false;
        if (!q) return true;
        return (
          f.provider.toLowerCase().includes(q) ||
          f.location.toLowerCase().includes(q) ||
          f.country.toLowerCase().includes(q) ||
          f.feed_name.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--text-muted);">No transit feeds matched "' + escHtml(q) + '". Try searching "France", "Broward", "Spain", or "DART".</td></tr>';
      } else {
        tbody.innerHTML = filtered.map(f => {
          const typeBadges = (f.entity_types || []).map(t => {
            if (t === 'vp') return '<span class="badge badge-success" style="font-size:0.7rem; padding:0.15rem 0.45rem;">VehiclePositions</span>';
            if (t === 'tu') return '<span class="badge badge-info" style="font-size:0.7rem; padding:0.15rem 0.45rem;">TripUpdates</span>';
            if (t === 'sa') return '<span class="badge badge-warning" style="font-size:0.7rem; padding:0.15rem 0.45rem;">ServiceAlerts</span>';
            return '<span class="badge" style="font-size:0.7rem; padding:0.15rem 0.45rem;">' + escHtml(t) + '</span>';
          }).join(' ');

          const authBadge = f.auth_type === 'open'
            ? '<span class="badge badge-success" style="font-size:0.72rem; padding:0.2rem 0.5rem;">🔓 Open Access</span>'
            : '<span class="badge badge-warning" style="font-size:0.72rem; padding:0.2rem 0.5rem;">🔑 API Key Req.</span>';

          const directLink = f.direct_url
            ? '<a href="' + escHtml(f.direct_url) + '" target="_blank" rel="noopener" class="btn" style="padding:0.25rem 0.6rem; font-size:0.75rem;">📡 Live VP Feed</a>'
            : '';
          const tuLink = f.tu_url
            ? '<a href="' + escHtml(f.tu_url) + '" target="_blank" rel="noopener" class="btn" style="padding:0.25rem 0.6rem; font-size:0.75rem;">⏱️ TU Feed</a>'
            : '';

          return \`
            <tr>
              <td>
                <div style="font-weight:700; color:#f1f5f9; display:flex; align-items:center; gap:0.4rem;">
                  <span>\${escHtml(f.flag || '🌐')}</span>
                  <span>\${escHtml(f.provider)}</span>
                  \${f.official ? '<span title="Verified Official Transit Provider" style="color:#60a5fa; font-size:0.85rem;">✓</span>' : ''}
                </div>
                <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.2rem;">MDB Feed #\${escHtml(f.mdb_id)}</div>
              </td>
              <td>
                <div style="color:var(--text); font-weight:500;">\${escHtml(f.location)}</div>
                <div style="font-size:0.78rem; color:var(--text-muted);">\${escHtml(f.country)}</div>
              </td>
              <td>
                <div style="font-weight:600; color:#cbd5e1; margin-bottom:0.25rem;">\${escHtml(f.feed_name)}</div>
                <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">\${typeBadges}</div>
              </td>
              <td>\${authBadge}</td>
              <td>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
                  \${directLink}
                  \${tuLink}
                </div>
              </td>
            </tr>
          \`;
        }).join('');
      }

      if (countEl) {
        countEl.textContent = 'Showing ' + filtered.length + ' of ' + GLOBAL_CATALOG.length + ' verified feeds';
      }
    }

    function escHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function renderTrendChart(history) {
      const container = document.getElementById("chartContainer");
      if (!container) return;
      if (!history || history.length === 0) {
        container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#9ca3af;font-size:0.875rem;">No historical scans available for this transit market yet.</div>';
        return;
      }

      // Parse scan_time robustly: bundled snapshots use ISO, older rows use
      // a space separator that Safari Date.parse rejects, so normalize first.
      const parseScanTime = (s) => new Date(String(s || "").replace(" ", "T"));
      // Sort chronological
      const pts = [...history].filter((p) => p.ghost_bus_rate_pct != null).sort((a, b) => parseScanTime(a.scan_time) - parseScanTime(b.scan_time));
      const width = container.clientWidth || 900;
      const height = 200;
      const padLeft = 45;
      const padRight = 20;
      const padTop = 20;
      const padBottom = 35;
      const chartW = width - padLeft - padRight;
      const chartH = height - padTop - padBottom;

      // Dynamic ceiling: data maximum rounded up to the next 10, minimum 10.
      const dataMax = Math.max(...pts.map(p => p.ghost_bus_rate_pct), 0);
      const maxRate = Math.max(10, Math.ceil(dataMax / 10) * 10);
      const minRate = 0;
      const step = maxRate <= 20 ? 5 : 10;
      const ticks = [];
      for (let t = 0; t <= maxRate; t += step) ticks.push(t);

      const getX = (idx) => padLeft + (idx / Math.max(pts.length - 1, 1)) * chartW;
      const getY = (val) => padTop + chartH - ((val - minRate) / (maxRate - minRate)) * chartH;

      const ghostPoints = pts.map((p, i) => \`\${getX(i)},\${getY(p.ghost_bus_rate_pct)}\`).join(" ");
      const onTimePoints = pts.map((p, i) => \`\${getX(i)},\${getY(p.overall_on_time_pct / 3)}\`).join(" "); // scaled for visual context

      let svg = \`<svg class="trend-chart" viewBox="0 0 \${width} \${height}">
        <defs>
          <linearGradient id="ghostGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ec4899" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#ec4899" stop-opacity="0.0"/>
          </linearGradient>
        </defs>

        <!-- Grid Lines -->
        \${ticks.map(t => \`<line x1="\${padLeft}" y1="\${getY(t)}" x2="\${width - padRight}" y2="\${getY(t)}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3"/>\`).join("")}

        <!-- Y Axis Labels -->
        \${ticks.map(t => \`<text x="\${padLeft - 8}" y="\${getY(t) + 4}" fill="#9ca3af" font-size="11" text-anchor="end" font-family="JetBrains Mono">\${t}%</text>\`).join("")}

        <!-- Area fill under ghost rate -->
        <polygon points="\${padLeft},\${getY(0)} \${ghostPoints} \${getX(pts.length - 1)},\${getY(0)}" fill="url(#ghostGrad)" />

        <!-- Line: Ghost Bus Rate -->
        <polyline points="\${ghostPoints}" fill="none" stroke="#ec4899" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />\`;

      // Data dots and labels
      pts.forEach((p, i) => {
        const x = getX(i);
        const y = getY(p.ghost_bus_rate_pct);
        const dateObj = parseScanTime(p.scan_time);
        const timeLabel = isNaN(dateObj.getTime()) ? p.scan_time.slice(-8) : dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        svg += \`
          <circle cx="\${x}" cy="\${y}" r="4.5" fill="#ec4899" stroke="#111827" stroke-width="2" />
          <text x="\${x}" y="\${y - 9}" fill="#f472b6" font-size="10.5" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">\${p.ghost_bus_rate_pct}%</text>
          <text x="\${x}" y="\${height - 10}" fill="#9ca3af" font-size="10" text-anchor="middle" font-family="JetBrains Mono">\${timeLabel}</text>
        \`;
      });

      svg += \`</svg>\`;
      container.innerHTML = svg;
    }

    function switchCity(cityKey, narrowOverview = false) {
      const normalized = CITY_ALIASES[cityKey.toLowerCase()] || cityKey;
      const data = CITIES_DATA[normalized];
      if (!data) return;

      currentCityKey = normalized;

      // 1. Update chip buttons
      document.querySelectorAll('.city-chip').forEach(btn => {
        const isMatch = btn.getAttribute('data-city') === normalized;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      // 2. Update page title & URLs without full reload
      const latest = data.latest;
      const cov = latest.coverage_details || {};
      document.getElementById('pageTitle').textContent = \`Ghost Bus Tracker | \${latest.transit_system} — \${latest.city}\`;
      
      const newUrl = new URL(window.location);
      newUrl.searchParams.set('city', normalized);
      window.history.replaceState({ city: normalized }, '', newUrl);
      try { localStorage.setItem('gbt_selected_city', normalized); } catch(e){}

      // Picking one city narrows the overview to that market. The All
      // button in the overview restores every market.
      if (narrowOverview) {
        overviewHidden = new Set(overviewMarketIds().filter(id => id !== normalized));
        try { localStorage.setItem('gbt_overview_hidden', JSON.stringify([...overviewHidden])); } catch(e){}
        renderOverview();
      }

      // 3. Update Header & Pills
      document.getElementById('brandIcon').textContent = data.icon || "🚌";
      document.getElementById('headerCityPill').textContent = \`📍 \${latest.city}\`;
      document.getElementById('subtitleText').innerHTML = \`Automated Transit Reliability &amp; Ghost Bus Detection for <strong>\${escHtml(latest.transit_system)}</strong> in <strong>\${escHtml(latest.city)}</strong>\`;
      document.getElementById('pillCity').innerHTML = \`🏙️ <strong>City:</strong> \${escHtml(latest.city)}\`;
      document.getElementById('pillSystem').innerHTML = \`🚍 <strong>Transit System:</strong> \${escHtml(latest.transit_system)}\`;
      document.getElementById('pillCoverage').innerHTML = \`🗺️ <strong>Coverage:</strong> \${escHtml(latest.region)}\`;
      document.getElementById('pillModes').innerHTML = \`🚊 <strong>Modes:</strong> \${escHtml(cov.modes || "Bus, Rail & Transit")}\`;

      // 4. Update Status Badge
      const isHealthy = latest.ghost_bus_rate_pct != null && latest.ghost_bus_rate_pct < 5.0;
      const isElevated = latest.ghost_bus_rate_pct != null && latest.ghost_bus_rate_pct < 15.0;
      const badgeHtml = latest.ghost_bus_rate_pct == null
        ? \`<span class="badge badge-info" id="statusBadge">⚪ No Data (No Scheduled Trips)</span>\`
        : isHealthy
        ? \`<span class="badge badge-success" id="statusBadge">🟢 Healthy (&lt;5% Ghosts)</span>\`
        : isElevated
        ? \`<span class="badge badge-warning" id="statusBadge">🟡 Elevated Ghosts (\${escHtml(latest.ghost_bus_rate_pct)}%)</span>\`
        : \`<span class="badge badge-danger" id="statusBadge">🔴 Critical Ghosting (\${escHtml(latest.ghost_bus_rate_pct)}%)</span>\`;
      document.getElementById('badgeContainer').innerHTML = badgeHtml;

      // 5. Update KPI Cards
      document.getElementById('kpiGhostRate').textContent = latest.ghost_bus_rate_pct == null ? 'N/A' : \`\${latest.ghost_bus_rate_pct}%\`;
      document.getElementById('kpiGhostDesc').textContent = latest.ghost_bus_rate_pct == null ? 'no scheduled trips in feed window' : \`\${latest.total_ghost_trips} missing or dropped runs\`;
      document.getElementById('kpiOnTime').textContent = latest.overall_on_time_pct == null ? 'N/A' : \`\${latest.overall_on_time_pct}%\`;
      const dd0 = latest.delay_distribution || {};
      const delayN = (dd0.early || 0) + (dd0.on_time || 0) + (dd0.minor_delay || 0) + (dd0.severe_delay || 0);
      document.getElementById('kpiOnTimeDesc').textContent = latest.overall_on_time_pct == null ? 'no trips with delay data' : delayN < 10 ? \`\${'Departures within -1m to +5m'} · based on \${delayN} trips\` : 'Departures within -1m to +5m';
      document.getElementById('kpiFleet').textContent = latest.total_tracked_vehicles;
      document.getElementById('kpiScheduled').textContent = latest.total_scheduled_trips;
      if (latest.mean_delay_sec == null) {
        document.getElementById('kpiMeanDelay').textContent = 'N/A';
        document.getElementById('kpiMeanDelayDesc').textContent = 'no delay data in current snapshot';
      } else {
        const meanSign = latest.mean_delay_sec >= 0 ? '+' : '-';
        const meanAbs = Math.abs(latest.mean_delay_sec);
        document.getElementById('kpiMeanDelay').textContent = \`\${meanSign}\${(meanAbs / 60.0).toFixed(1)}m\`;
        document.getElementById('kpiMeanDelayDesc').textContent = \`\${meanSign}\${meanAbs}s average delay\`;
      }

      // Refresh is available for markets with live scans; static markets
      // show a note until their first scan lands.
      const refreshBtn = document.getElementById('refreshBtn');
      const isLive = !!(CITIES_DATA[normalized] && CITIES_DATA[normalized].live);
      if (refreshBtn) {
        refreshBtn.disabled = !isLive;
        refreshBtn.title = isLive ? '' : 'No live scan ingested for this market yet';
      }
      let staticNote = document.getElementById('staticNote');
      if (!isLive && !staticNote) {
        const actions = document.querySelector('.header-actions');
        if (actions) {
          staticNote = document.createElement('div');
          staticNote.id = 'staticNote';
          staticNote.style.cssText = 'margin-top:0.5rem;font-size:0.8rem;color:var(--text-muted);';
          staticNote.textContent = 'Static snapshot for this market (no live scan ingested yet).';
          actions.appendChild(staticNote);
        }
      } else if (isLive && staticNote) {
        staticNote.remove();
      }
      // 6. Update Delay Distribution Bar & Legend
      const dist = latest.delay_distribution || {};
      const totalTrips = latest.total_scheduled_trips || 1;
      const pct = (n) => ((n / totalTrips) * 100).toFixed(1);

      document.getElementById('segOnTime').style.width = \`\${pct(dist.on_time || 0)}%\`;
      document.getElementById('segEarly').style.width = \`\${pct(dist.early || 0)}%\`;
      document.getElementById('segMinor').style.width = \`\${pct(dist.minor_delay || 0)}%\`;
      document.getElementById('segSevere').style.width = \`\${pct(dist.severe_delay || 0)}%\`;
      document.getElementById('segGhost').style.width = \`\${pct(dist.ghost || 0)}%\`;
      document.getElementById('segCanceled').style.width = \`\${pct(dist.canceled || 0)}%\`;

      document.getElementById('legOnTime').textContent = \`\${dist.on_time || 0} (\${pct(dist.on_time || 0)}%)\`;
      document.getElementById('legEarly').textContent = \`\${dist.early || 0} (\${pct(dist.early || 0)}%)\`;
      document.getElementById('legMinor').textContent = \`\${dist.minor_delay || 0} (\${pct(dist.minor_delay || 0)}%)\`;
      document.getElementById('legSevere').textContent = \`\${dist.severe_delay || 0} (\${pct(dist.severe_delay || 0)}%)\`;
      document.getElementById('legGhost').textContent = \`\${dist.ghost || 0} (\${pct(dist.ghost || 0)}%)\`;
      document.getElementById('legCanceled').textContent = \`\${dist.canceled || 0} (\${pct(dist.canceled || 0)}%)\`;

      // 7. Render Trend Chart
      renderTrendChart(data.history);

      // 8. Update Worst Routes Table
      const routesBody = document.getElementById('routesTableBody');
      const routes = latest.worst_routes_by_ghost || [];
      routesBody.innerHTML = routes.map(r => {
        const s = r.avg_delay_sec >= 0 ? '+' : '-';
        const avgLabel = r.avg_delay_sec == null ? "N/A" : \`\${s}\${(Math.abs(r.avg_delay_sec) / 60.0).toFixed(1)}m\`;
        return \`
        <tr>
          <td><span class="route-pill">\${escHtml(r.route_name || r.route_id)}</span></td>
          <td>\${escHtml(r.total_trips)}</td>
          <td>\${escHtml(r.tracked_vehicles)}</td>
          <td><strong class="text-ghost">\${escHtml(r.ghost_trips)}</strong></td>
          <td><strong class="text-ghost">\${escHtml(r.ghost_rate_pct)}%</strong></td>
          <td>\${escHtml(r.on_time_pct)}%</td>
          <td>\${avgLabel}</td>
        </tr>
      \`}).join('');

      // 9. Update Ghost Trips Diagnostics Log
      const ghostBody = document.getElementById('ghostTripsBody');
      const ghosts = latest.sample_ghost_trips || [];
      ghostBody.innerHTML = ghosts.slice(0, 10).map(g => \`
        <tr>
          <td><code style="font-family: var(--font-mono); color: #93c5fd;">\${escHtml(g.trip_id)}</code></td>
          <td>Route \${escHtml(g.route_id)}</td>
          <td>\${escHtml(g.start_time || "N/A")}</td>
          <td><span class="badge badge-warning">\${escHtml(g.status)}</span></td>
          <td style="color: #fca5a5;">\${escHtml(g.reason)}</td>
        </tr>
      \`).join('');

      // 10. Update Coverage Card
      document.getElementById('covAgency').textContent = latest.transit_system;
      document.getElementById('covAgencyDesc').textContent = cov.agency_desc || latest.agency;
      document.getElementById('covJurisdiction').textContent = latest.city;
      document.getElementById('covJurisdictionDesc').textContent = cov.jurisdiction_desc || latest.region;
      document.getElementById('covModes').textContent = cov.modes || "Bus, Rail & Transit";
      document.getElementById('covModesDesc').textContent = cov.modes_desc || "Transit routes across metro area";
      document.getElementById('covProtocol').textContent = cov.protocol || "GTFS Realtime (GTFS-RT)";
      document.getElementById('covProtocolDesc').textContent = cov.protocol_desc || "Protobuf feeds";
      document.getElementById('covPresetTitle').textContent = cov.preset_info || "Multi-City Presets";
      document.getElementById('covPresetDesc').textContent = cov.preset_info_desc || "CLI presets available for mpls, sf, chicago, boston, nyc.";

      // 11. Update API link & Footer
      document.getElementById('apiLink').href = \`/api/latest?city=\${normalized}\`;
      document.getElementById('footerAgencyLink').href = data.website || "https://www.metrotransit.org";
      document.getElementById('footerAgencyLink').textContent = \`\${latest.transit_system} Official Site\`;
      document.getElementById('footerScanTime').textContent = latest.scan_time;
      document.getElementById('footerText').innerHTML = \`Tracking <strong>\${escHtml(latest.transit_system)}</strong> • Serving <strong>\${escHtml(latest.city)}</strong> (\${escHtml(latest.region)}) • Powered by Cloudflare Workers &amp; Git-Scraping • <a href="https://github.com/aminamos/ghost-bus-tracker" target="_blank" rel="noopener">GitHub Repository</a> • <a href="\${escHtml(data.website || 'https://www.metrotransit.org')}" target="_blank" rel="noopener" id="footerAgencyLink">\${escHtml(latest.transit_system)} Official Site</a>\`;

      // Clear search box filter
      const searchBox = document.getElementById('routeSearch');
      if (searchBox) searchBox.value = '';
    }

    // All Markets Overview: merged comparison with text filter plus
    // multi-select checkboxes. Hidden set persists in localStorage;
    // ?cities=a,b deep-links a visible selection.
    let overviewHidden = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem('gbt_overview_hidden') || '[]');
      if (Array.isArray(saved)) overviewHidden = new Set(saved);
    } catch(e){}

    function overviewMarketIds() {
      return Object.keys(CITIES_DATA);
    }

    function overviewSelectAll(select) {
      overviewHidden = select ? new Set() : new Set(overviewMarketIds());
      try { localStorage.setItem('gbt_overview_hidden', JSON.stringify([...overviewHidden])); } catch(e){}
      renderOverview();
    }

    function overviewSelectLive(onlyLive) {
      overviewHidden = new Set(
        overviewMarketIds().filter(id => onlyLive ? !CITIES_DATA[id].live : false)
      );
      try { localStorage.setItem('gbt_overview_hidden', JSON.stringify([...overviewHidden])); } catch(e){}
      renderOverview();
    }

    function overviewToggle(id, show) {
      if (show) overviewHidden.delete(id);
      else overviewHidden.add(id);
      try { localStorage.setItem('gbt_overview_hidden', JSON.stringify([...overviewHidden])); } catch(e){}
      renderOverview();
    }

    function renderOverview() {
      const tbody = document.getElementById('overviewTableBody');
      const countEl = document.getElementById('overviewCount');
      if (!tbody) return;
      const input = document.getElementById('overviewSearch');
      const q = (input ? input.value : '').toLowerCase().trim();
      const ids = overviewMarketIds().filter(id => {
        if (overviewHidden.has(id)) return false;
        if (!q) return true;
        const d = CITIES_DATA[id];
        const s = d.latest || {};
        return (
          (d.shortName || '').toLowerCase().includes(q) ||
          (d.agency || '').toLowerCase().includes(q) ||
          (s.city || '').toLowerCase().includes(q) ||
          (s.country || '').toLowerCase().includes(q) ||
          id.includes(q)
        );
      });
      tbody.innerHTML = ids.map(id => {
        const d = CITIES_DATA[id];
        const s = d.latest || {};
        const mean = s.mean_delay_sec;
        const ms = mean == null ? "N/A" : (mean >= 0 ? '+' : '-') + (Math.abs(mean) / 60.0).toFixed(1) + 'm';
        const badge = d.live
          ? '<span class="badge badge-success" style="font-size:0.72rem; padding:0.2rem 0.5rem;">Live</span>'
          : '<span class="badge badge-warning" style="font-size:0.72rem; padding:0.2rem 0.5rem;">Static</span>';
        return \`
        <tr>
          <td><input type="checkbox" checked onchange="overviewToggle('\${id}', this.checked)" aria-label="Show \${escHtml(d.shortName || id)}"></td>
          <td><a href="javascript:void(0)" onclick="switchCity('\${id}', true)" style="color:#93c5fd;">\${escHtml(d.shortName || id)}</a> <span style="color:var(--text-muted); font-size:0.75rem;">\${escHtml(d.agency || '')}</span></td>
          <td><strong class="text-ghost">\${s.ghost_bus_rate_pct == null ? "N/A" : escHtml(s.ghost_bus_rate_pct) + "%"}</strong></td>
          <td>\${s.overall_on_time_pct == null ? "N/A" : escHtml(s.overall_on_time_pct) + "%"}</td>
          <td>\${escHtml(s.total_scheduled_trips)}</td>
          <td>\${escHtml(s.total_tracked_vehicles)}</td>
          <td>\${ms}</td>
          <td>\${badge}</td>
        </tr>
      \`}).join('');
      if (countEl) countEl.textContent = \`Showing \${ids.length} of \${overviewMarketIds().length} markets\`;
    }

    function filterRoutes() {
      const q = document.getElementById('routeSearch').value.toLowerCase();
      const rows = document.querySelectorAll('#routesTable tbody tr');
      rows.forEach(r => {
        const text = r.textContent.toLowerCase();
        r.style.display = text.includes(q) ? '' : 'none';
      });
    }

    async function fetchLiveMetrics() {
      const btn = document.getElementById('refreshBtn');
      try {
        if (btn) btn.textContent = '⏳ Refreshing...';
        const res = await fetch(\`/api/latest?city=\${currentCityKey}&fresh=1\`);
        if (res.ok) {
          const freshData = await res.json();
          if (CITIES_DATA[currentCityKey]) {
            CITIES_DATA[currentCityKey].latest = freshData;
            CITIES_DATA[currentCityKey].live = freshData.live !== false;
            switchCity(currentCityKey);
            renderOverview();
          }
        }
      } catch (e) {
        alert('Failed to refresh feed: ' + e);
      } finally {
        if (btn && !btn.disabled) btn.textContent = '🔄 Refresh Feed';
      }
    }

    // Auto-detect city from query string or localStorage on load
    window.addEventListener('DOMContentLoaded', () => {
      const urlParams = new URLSearchParams(window.location.search);
      // ?cities=a,b deep-links a visible overview selection (hidden = rest).
      const citiesParam = urlParams.get('cities');
      if (citiesParam) {
        const wanted = new Set(
          citiesParam.split(',').map(s => {
            const clean = String(s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/_/g, '-');
            return CITY_ALIASES[clean] || clean;
          }).filter(id => CITIES_DATA[id])
        );
        if (wanted.size > 0) {
          overviewHidden = new Set(overviewMarketIds().filter(id => !wanted.has(id)));
          try { localStorage.setItem('gbt_overview_hidden', JSON.stringify([...overviewHidden])); } catch(e){}
        }
      }
      renderOverview();
      const cityQuery = urlParams.get('city') || urlParams.get('location') || urlParams.get('preset');
      const initialKey = cityQuery || currentCityKey;
      const normalized = CITY_ALIASES[String(initialKey).toLowerCase()] || initialKey;
      if (normalized && CITIES_DATA[normalized]) {
        switchCity(normalized, !citiesParam && !!cityQuery);
      } else {
        renderTrendChart(CITIES_DATA[currentCityKey]?.history);
      }
      filterGlobalCatalog();
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.city) {
        switchCity(e.state.city, true);
      }
    });
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env, ctx) {
    // Cloudflare Worker standard CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    try {
      const url = new URL(request.url);
      const path = url.pathname;
      const fresh = url.searchParams.has("fresh");

      // Resolve requested city. HTML pages default to Twin Cities, but API
      // endpoints return 404 for unknown markets instead of silent fallback.
      const rawCity =
        url.searchParams.get("city") ||
        url.searchParams.get("location") ||
        url.searchParams.get("preset");
      const cityKey = normalizeCityKey(rawCity);
      const strictKey = lookupCityKey(rawCity);
      const isApi = path.startsWith("/api/");
      if (rawCity && !strictKey && isApi) {
        return jsonResponse(
          {
            error: `Unknown market '${rawCity}'`,
            supported_markets: CITY_PRESETS.map((p) => p.id),
          },
          404
        );
      }

      // Health check
      if (path === "/health" || path === "/api/health") {
        return jsonResponse({
          status: "ok",
          service: "ghost-bus-tracker-worker",
          agency: env?.AGENCY_NAME || "Metro Transit (Twin Cities)",
          supported_markets: CITY_PRESETS.map((p) => p.id),
          storage: {
            r2: !!(env && env.SNAPSHOT_BUCKET),
            d1: !!(env && env.HISTORY_DB),
          },
          timestamp: new Date().toISOString(),
        });
      }

      // Manual scan trigger (cron equivalent on demand). Guarded by the
      // SCAN_TOKEN secret; ?city=<id> scans one market, otherwise all.
      if (path === "/api/scan") {
        if (request.method !== "POST") {
          return jsonResponse({ error: "Use POST to trigger a scan" }, 405);
        }
        if (!env || !env.SCAN_TOKEN) {
          return jsonResponse({ error: "Manual scan disabled (no SCAN_TOKEN configured)" }, 503);
        }
        const token = request.headers.get("X-Scan-Token") || url.searchParams.get("token");
        if (token !== env.SCAN_TOKEN) {
          return jsonResponse({ error: "Unauthorized" }, 401);
        }
        const onlyIds = rawCity ? [cityKey] : null;
        const started = Date.now();
        const results = await scanAllMarkets(env, onlyIds);
        const summary = await Promise.all(results.map(async (r) => {
          let stored = { r2: false, d1: false };
          if (r.status === "ok" && r.snapshot) {
            stored = await persistSnapshot(env, r.marketId, r.snapshot);
            await invalidateMarketCache(r.marketId);
          }
          return {
            market: r.marketId,
            status: r.status,
            scan_time: r.snapshot ? r.snapshot.scan_time : null,
            ghost_bus_rate_pct: r.snapshot ? r.snapshot.ghost_bus_rate_pct : null,
            stored,
            error: r.error || null,
          };
        }));
        return jsonResponse({ status: "ok", elapsed_ms: Date.now() - started, results: summary });
      }

      // Manual GitHub archive trigger (daily-cron equivalent on demand).
      // Guarded by the SCAN_TOKEN secret, same as /api/scan.
      if (path === "/api/archive") {
        if (request.method !== "POST") {
          return jsonResponse({ error: "Use POST to trigger an archive" }, 405);
        }
        if (!env || !env.SCAN_TOKEN) {
          return jsonResponse({ error: "Manual archive disabled (no SCAN_TOKEN configured)" }, 503);
        }
        const token = request.headers.get("X-Scan-Token") || url.searchParams.get("token");
        if (token !== env.SCAN_TOKEN) {
          return jsonResponse({ error: "Unauthorized" }, 401);
        }
        if (!env.GITHUB_TOKEN) {
          return jsonResponse({ error: "GitHub archive disabled (no GITHUB_TOKEN configured)" }, 503);
        }
        const started = Date.now();
        try {
          const result = await runGitHubArchive(env, ctx);
          return jsonResponse({ status: "ok", elapsed_ms: Date.now() - started, ...result });
        } catch (e) {
          return jsonResponse({ error: `Archive failed: ${e.message}` }, 502);
        }
      }

      // Assemble live snapshots per market from Worker storage (R2 latest +
      // D1 history, written by the scheduled scan), falling back to the
      // frozen GitHub archive, then the bundle. Twin Cities additionally
      // falls back to the legacy root files. This assembly reads storage
      // for all 108 markets, so it runs lazily: only the dashboard and the
      // latest/history/summary APIs need it. Catalog and proxy endpoints
      // skip it entirely.
      let allCitiesCtx = null;
      const loadAllCities = async () => {
        if (!allCitiesCtx) {
          const liveByCity = {};
          await Promise.all(
            CITY_PRESETS.map(async (cp) => {
              const [latestRes, historyRes] = await Promise.all([
                fetchMarketLatest(cp.id, env, ctx, fresh),
                fetchMarketHistory(cp.id, env, ctx, fresh, 500),
              ]);
              let latest = latestRes.data;
              let live = latestRes.live;
              let history = historyRes.data;
              if (!latest && cp.id === "twin-cities") {
                const legacy = await fetchSnapshot("latest.json", DEFAULT_LATEST, ctx, fresh);
                latest = legacy.data;
                live = false;
                if (!history) {
                  const legacyHist = await fetchSnapshot("history.json", DEFAULT_HISTORY, ctx, fresh);
                  history = legacyHist.data;
                }
              }
              if (latest) liveByCity[cp.id] = { latest, history, live };
            })
          );
          const allCities = getAllCitiesData(liveByCity);
          const targetCityData = allCities[cityKey] || allCities["twin-cities"];
          allCitiesCtx = { allCities, targetCityData, cityIsLive: !!targetCityData.live };
        }
        return allCitiesCtx;
      };

      // Latest Snapshot API
      if (path === "/api/latest") {
        const { targetCityData, cityIsLive } = await loadAllCities();
        return jsonResponse({ ...targetCityData.latest, stale: !cityIsLive, live: cityIsLive });
      }
      // History API: per-market full series (D1 first, then the frozen
      // GitHub archive, then the bundle). The dashboard assembly caps
      // embedded history at 500 rows, so fetch the full series here.
      if (path === "/api/history") {
        const { targetCityData } = await loadAllCities();
        const full = await fetchMarketHistory(cityKey, env, ctx, false);
        return jsonResponse(full.data || targetCityData.history);
      }

      // Summary Scorecard API
      if (path === "/api/summary") {
        const { targetCityData, cityIsLive } = await loadAllCities();
        const snap = targetCityData.latest;
        return jsonResponse({
          market_id: cityKey,
          agency: snap.agency,
          transit_system: snap.transit_system,
          city: snap.city,
          region: snap.region,
          state: snap.state,
          country: snap.country,
          scan_time: snap.scan_time,
          ghost_bus_rate_pct: snap.ghost_bus_rate_pct,
          overall_on_time_pct: snap.overall_on_time_pct,
          total_scheduled_trips: snap.total_scheduled_trips,
          total_tracked_vehicles: snap.total_tracked_vehicles,
          total_ghost_trips: snap.total_ghost_trips,
          mean_delay_sec: snap.mean_delay_sec,
          stale: !cityIsLive,
          live: cityIsLive,
        });
      }

      // List supported markets API
      if (path === "/api/markets" || path === "/api/cities" || path === "/api/presets") {
        return jsonResponse({
          markets: CITY_PRESETS,
          aliases: CITY_ALIASES,
        });
      }

      // Global MobilityDatabase Catalog & Feeds API
      if (path === "/api/catalog" || path === "/api/feeds") {
        const q =
          url.searchParams.get("q") ||
          url.searchParams.get("search") ||
          url.searchParams.get("query") ||
          "";
        const country = url.searchParams.get("country") || "";
        const limit = Math.min(
          parseInt(url.searchParams.get("limit") || "100", 10) || 100,
          200
        );

        // Filter first over the full catalog, then cap: slicing before the
        // country filter would silently drop matching feeds.
        let results = searchGlobalCatalog(q, GLOBAL_TRANSIT_CATALOG.length);
        if (country && country.toLowerCase() !== "all") {
          results = results.filter(
            (f) => f.country.toLowerCase() === country.toLowerCase()
          );
        }
        const totalMatching = results.length;
        results = results.slice(0, limit);
        return jsonResponse({
          status: "ok",
          total_matching: totalMatching,
          catalog_total: GLOBAL_TRANSIT_CATALOG.length,
          query: q || null,
          country: country || null,
          feeds: results,
        });
      }

      // Live GTFS-RT Protobuf Proxy (allowlisted hosts only, with CORS).
      // Custom ?url= values must be https on an allowlisted host. The
      // canonical per-market default feeds may use http because the URL
      // comes from this project's own config. Redirect hops get the same
      // checks. API keys inject only for canonical default feeds.
      if (path === "/api/live/vp" || path === "/api/live/tu") {
        const isVP = path === "/api/live/vp";
        const feeds = CITY_FEED_URLS[cityKey] || CITY_FEED_URLS["twin-cities"];
        const defaultFeed = isVP ? feeds.vp : feeds.tu;
        const requested = url.searchParams.get("url");
        const canonicalUrls = new Set(
          Object.values(CITY_FEED_URLS).flatMap(({ vp, tu }) => {
            const urls = [];
            try { urls.push(new URL(vp).href); } catch { /* skip */ }
            try { urls.push(new URL(tu).href); } catch { /* skip */ }
            return urls;
          })
        );
        // Redirect hops may land on a sibling subdomain of the same
        // registrable domain as the requested city's own feeds
        // (St. Louis: www -> gtfs.metrostlouis.org, Phoenix: app ->
        // mna.mecatran.com). Custom initial URLs never get this
        // allowance. Shared hosting domains (amazonaws.com) never count
        // as sibling domains: any bucket there is a different tenant.
        const registrableDomain = (host) =>
          String(host || "").toLowerCase().split(".").slice(-2).join(".");
        const SHARED_HOSTING_DOMAINS = new Set(["amazonaws.com"]);
        const allowedDomains = new Set(
          [feeds.vp, feeds.tu].flatMap((u) => {
            try {
              const d = registrableDomain(new URL(u).hostname);
              return SHARED_HOSTING_DOMAINS.has(d) ? [] : [d];
            } catch { return []; }
          })
        );
        // Exact redirect hosts beyond the domain rule. Austin CapMetro
        // Socrata downloads redirect to this FedRAMP S3 host (observed
        // 2026-12-13). Other S3 buckets stay rejected.
        const REDIRECT_EXACT_HOSTS = new Set([
          "sa-core-blob-storage-us-east-1-fedramp-prod.s3-fips.us-east-1.amazonaws.com",
        ]);
        const urlAllowed = (u, isRedirect = false) =>
          canonicalUrls.has(u.href) ||
          (u.protocol === "https:" && allowedProxyHost(u.hostname)) ||
          (isRedirect && u.protocol === "https:" && allowedDomains.has(registrableDomain(u.hostname))) ||
          (isRedirect && u.protocol === "https:" && REDIRECT_EXACT_HOSTS.has(u.hostname));
        let upstreamUrl = requested || defaultFeed;
        let parsed;
        try {
          parsed = new URL(upstreamUrl);
        } catch {
          return jsonResponse({ error: "Invalid url parameter" }, 400);
        }
        if (!urlAllowed(parsed)) {
          return jsonResponse({ error: "Feed host is not allowlisted", host: parsed.hostname }, 400);
        }
        const headers = { "User-Agent": "GhostBusTracker-Worker/0.1.0" };
        if (!requested) {
          const preset = getScanPreset(cityKey);
          const apiKey = preset && preset.requiresKey ? env?.[preset.keyEnvVar] : null;
          if (apiKey) {
            if (preset.keyParam) {
              const sep = parsed.search ? "&" : "?";
              upstreamUrl = `${parsed.origin}${parsed.pathname}${parsed.search}${sep}${preset.keyParam}=${encodeURIComponent(apiKey)}`;
            } else if (preset.keyHeader) {
              headers[preset.keyHeader] = apiKey;
            }
          }
        }
        try {
          let current = upstreamUrl;
          let upstream;
          for (let hop = 0; hop <= 3; hop++) {
            upstream = await fetch(current, { headers, redirect: "manual" });
            if (!(upstream.status >= 300 && upstream.status < 400)) break;
            const loc = upstream.headers.get("location");
            if (!loc || hop === 3) throw new Error(`Upstream returned ${upstream.status}`);
            const next = new URL(loc, current);
            if (!urlAllowed(next, true)) {
              return jsonResponse({ error: "Feed redirect target is not allowlisted", host: next.hostname }, 400);
            }
            current = next.href;
          }
          if (!upstream.ok) throw new Error(`Upstream returned ${upstream.status}`);
          const buf = await upstream.arrayBuffer();
          return new Response(buf, {
            headers: {
              "Content-Type": "application/x-protobuf",
              "Cache-Control": "public, max-age=15",
              "Access-Control-Allow-Origin": "*",
              "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            },
          });
        } catch (err) {
          return jsonResponse({ error: "Failed to proxy live protobuf feed: " + err.message }, 502);
        }
      }

      // Proxy live routes from NextTrip REST API (Twin Cities only)
      if (path === "/api/routes") {
        if (cityKey !== "twin-cities") {
          return jsonResponse(
            { error: "The routes proxy only supports the Twin Cities NextTrip feed (?city=twin-cities)" },
            400
          );
        }
        try {
          const upstream = await fetch(
            "https://svc.metrotransit.org/nextrip/routes",
            {
              headers: { "User-Agent": "GhostBusTracker-Worker/0.1.0" },
            }
          );
          const data = await upstream.json();
          return jsonResponse(data);
        } catch (err) {
          return jsonResponse(
            { error: "Failed to fetch upstream routes: " + err.message },
            502
          );
        }
      }

      // Live departures from NextTrip REST API (Twin Cities only).
      // GET /api/departures?stop=<id>[&route=<short name>][&city=twin-cities]
      // Small shaped payload for the iOS widget and the ESP32 board.
      // Default stop 17941 = Hennepin & Spruce Station NB (in front of MCTC).
      if (path === "/api/departures") {
        if (cityKey !== "twin-cities") {
          return jsonResponse(
            { error: "The departures proxy only supports the Twin Cities NextTrip feed (?city=twin-cities)" },
            400
          );
        }
        const stopId = (url.searchParams.get("stop") || "17941").trim();
        if (!/^\d{1,6}$/.test(stopId)) {
          return jsonResponse({ error: "Invalid stop parameter: expected a numeric stop ID" }, 400);
        }
        const routeFilter = (url.searchParams.get("route") || "").trim().toLowerCase();
        let upstream;
        try {
          upstream = await fetch(
            `https://svc.metrotransit.org/nextripv2/${stopId}`,
            {
              headers: { "User-Agent": "GhostBusTracker-Worker/0.1.0" },
            }
          );
        } catch (err) {
          return jsonResponse(
            { error: "Failed to fetch upstream departures: " + err.message },
            502
          );
        }
        if (upstream.status === 400) {
          return jsonResponse({ error: "Unknown stop ID", stop_id: stopId }, 404);
        }
        if (!upstream.ok) {
          return jsonResponse(
            { error: `Upstream returned ${upstream.status}` },
            502
          );
        }
        let data;
        try {
          data = await upstream.json();
        } catch (err) {
          return jsonResponse({ error: "Upstream returned invalid JSON" }, 502);
        }
        const nowMs = Date.now();
        let departures = Array.isArray(data.departures) ? data.departures : [];
        if (routeFilter) {
          departures = departures.filter(
            (d) => String(d.route_short_name || "").toLowerCase() === routeFilter
          );
        }
        const shaped = departures.slice(0, 8).map((d) => {
          const depMs = Number(d.departure_time || 0) * 1000;
          return {
            route: d.route_short_name || d.route_id || "?",
            headsign: d.description || d.terminal || "",
            direction: d.direction_text || "",
            departs_in_min: depMs > 0 ? Math.max(0, Math.round((depMs - nowMs) / 60000)) : null,
            departure_text: d.departure_text || "",
            live: d.actual === true,
            vehicle_id: d.vehicle_id || null,
            trip_id: d.trip_id || null,
          };
        });
        const stopDesc = (Array.isArray(data.stops) && data.stops[0] && data.stops[0].description)
          || `Stop ${stopId}`;
        return new Response(JSON.stringify({
          stop_id: stopId,
          stop_name: stopDesc,
          generated_at: new Date().toISOString(),
          ttl_s: 30,
          departures: shaped,
        }, null, 2), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=30",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
          },
        });
      }

      // Web Dashboard (Root)
      if (path === "/" || path === "/index.html") {
        const { allCities, cityIsLive } = await loadAllCities();
        const html = renderHtml(cityKey, allCities, cityIsLive);
        return new Response(html, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=60",
          },
        });
      }

      return new Response("Not Found", { status: 404 });
    } catch (err) {
      return jsonResponse(
        {
          error: "Internal Server Error",
          message: err.message,
          timestamp: new Date().toISOString(),
        },
        500
      );
    }
  },

  /**
   * Cloudflare Worker Scheduled Cron Trigger
   * Runs every 30 minutes: scans every market's GTFS-RT feeds directly
   * (the scan-all pipeline, formerly the track.yml cron), stores the full
   * snapshot JSON in R2 (versioned copy + latest pointer), and upserts the
   * summary row into D1. Markets needing an API key are skipped unless
   * their secret is configured; one market's failure never blocks others.
   */
  async scheduled(event, env, ctx) {
    const work = (async () => {
      // Daily archive cron: commit live snapshots to the GitHub repo.
      if (event && event.cron === ARCHIVE_CRON) {
        if (!env || !env.GITHUB_TOKEN) {
          console.log("scheduled archive skipped: no GITHUB_TOKEN configured");
          return;
        }
        try {
          const result = await runGitHubArchive(env, ctx);
          console.log(
            `scheduled archive finished: committed=${result.committed} ` +
            `sha=${result.sha || "-"} files=${result.files} markets=${result.markets.join(",")}`
          );
        } catch (e) {
          console.log(`scheduled archive failed: ${e.message}`);
        }
        return;
      }
      const started = Date.now();
      const results = await scanAllMarkets(env);
      let ok = 0, failed = 0, skipped = 0;
      await Promise.all(results.map(async (r) => {
        if (r.status === "ok" && r.snapshot) {
          ok++;
          await persistSnapshot(env, r.marketId, r.snapshot);
          await invalidateMarketCache(r.marketId);
        } else if (r.status === "skipped") {
          skipped++;
        } else {
          failed++;
          console.log(`scheduled scan failed for ${r.marketId}: ${r.error}`);
        }
      }));
      console.log(
        `scheduled scan finished in ${Date.now() - started}ms: ` +
        `${ok} ok, ${failed} failed, ${skipped} skipped (no key)`
      );
    })();
    if (ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(work);
    } else {
      await work;
    }
  },
};
