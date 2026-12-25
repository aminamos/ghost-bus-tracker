# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **VIA Metropolitan Transit** in **San Antonio, TX** (San Antonio Metropolitan Area, Texas).
> **Transit System:** VIA | **Location:** San Antonio, TX | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:42.851000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`33.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `272` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `404` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+570.7s` (`+9.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+608.0s` (`+10.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 0.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 100** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 102** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 103** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 204** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 214** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 230** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 232** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 242** | 5 | 1 | 0 | **`0.0%`** | `0.0%` | `+13.6 min` |
| **Route 275** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 282** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 242** | `+13.6 min (+818.0s)` | `+13.6 min (+818s)` | 1 | `0.0%` |
| **Route 289** | `+10.1 min (+608.0s)` | `+10.1 min (+608s)` | 1 | `0.0%` |
| **Route 268** | `+4.8 min (+286.0s)` | `+4.8 min (+286s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| *Insufficient route frequency data in current snapshot* | - | - | - | - |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:42` | `0.0%` | `33.33%` | 272 | 404 | `+570.7s` |
| `2026-12-25 06:30:50` | `0.0%` | `25.0%` | 294 | 391 | `+486.2s` |
| `2026-12-25 06:00:40` | `0.0%` | `42.86%` | 337 | 392 | `+421.7s` |
| `2026-12-25 05:30:40` | `0.0%` | `62.5%` | 373 | 394 | `+307.1s` |
| `2026-12-25 05:01:21` | `0.0%` | `62.5%` | 403 | 399 | `+230.2s` |
| `2026-12-25 04:30:35` | `0.0%` | `81.82%` | 433 | 402 | `+117.2s` |
| `2026-12-25 04:00:36` | `46.2%` | `52.94%` | 487 | 399 | `+167.2s` |
| `2026-12-25 03:30:38` | `43.1%` | `57.89%` | 522 | 400 | `+184.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:42.851000+00:00`.*
