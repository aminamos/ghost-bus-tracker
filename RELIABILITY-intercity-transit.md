# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Intercity Transit** in **Olympia, WA** (Olympia Metropolitan Area, Washington).
> **Transit System:** Intercity Transit | **Location:** Olympia, WA | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-14T07:01:36.226000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`6.9%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`96.3%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `29` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `20` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+9.7s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 26 | 89.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 3.4% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 6.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 52** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `-159.0s` |
| **Route 15** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `-17.0s` |
| **Route 50** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 9** | 5 | 5 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 32** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 76** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 34** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 77** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 75** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 77** | `+0.9 min (+53.5s)` | `+1.1 min (+68s)` | 1 | `100.0%` |
| **Route 71** | `+0.6 min (+34.0s)` | `+0.6 min (+34s)` | 1 | `100.0%` |
| **Route 50** | `+0.5 min (+29.7s)` | `+1.5 min (+89s)` | 2 | `100.0%` |
| **Route 72** | `+0.4 min (+23.0s)` | `+0.4 min (+23s)` | 1 | `100.0%` |
| **Route 34** | `+0.4 min (+22.5s)` | `+0.7 min (+40s)` | 2 | `100.0%` |
| **Route 90** | `+0.3 min (+18.0s)` | `+0.3 min (+18s)` | 1 | `100.0%` |
| **Route 9** | `+0.2 min (+13.0s)` | `+1.1 min (+65s)` | 5 | `100.0%` |
| **Route 76** | `+0.2 min (+11.7s)` | `+0.6 min (+35s)` | 3 | `100.0%` |
| **Route 32** | `+0.2 min (+11.0s)` | `+0.2 min (+12s)` | 2 | `100.0%` |
| **Route 75** | `+0.0 min (+0.5s)` | `+0.0 min (+1s)` | 1 | `100.0%` |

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
| `t8B0-b87-sl9-v44` | Route 52 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t8B6-b9B-sl9-v44` | Route 15 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:01:36` | `6.9%` | `96.3%` | 29 | 20 | `+9.7s` |
| `2026-12-14 06:31:53` | `6.35%` | `88.14%` | 63 | 28 | `+13.2s` |
| `2026-12-14 06:01:36` | `0.0%` | `93.62%` | 94 | 34 | `+39.1s` |
| `2026-12-14 05:30:43` | `0.78%` | `92.19%` | 129 | 37 | `+37.8s` |
| `2026-12-14 05:01:51` | `0.0%` | `95.78%` | 166 | 40 | `+6.9s` |
| `2026-12-14 04:31:50` | `0.53%` | `97.07%` | 206 | 46 | `+6.2s` |
| `2026-12-14 04:00:40` | `0.0%` | `96.28%` | 242 | 50 | `+20.2s` |
| `2026-12-14 03:31:38` | `1.34%` | `97.79%` | 274 | 54 | `+24.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:01:36.226000+00:00`.*
