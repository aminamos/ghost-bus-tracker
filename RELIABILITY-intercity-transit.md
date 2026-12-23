# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Intercity Transit** in **Olympia, WA** (Olympia Metropolitan Area, Washington).
> **Transit System:** Intercity Transit | **Location:** Olympia, WA | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:52.416000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`9.68%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`92.86%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `31` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `20` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+17.2s` (`+0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 26 | 83.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 6.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 9.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 52** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `-25.0s` |
| **Route 15** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+0.3 min` |
| **Route 50** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `-3.7s` |
| **Route 9** | 5 | 5 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 32** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 76** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 34** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 77** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 75** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 90** | `+2.3 min (+138.0s)` | `+2.3 min (+138s)` | 1 | `100.0%` |
| **Route 32** | `+1.7 min (+104.5s)` | `+3.1 min (+188s)` | 2 | `100.0%` |
| **Route 34** | `+1.3 min (+77.0s)` | `+2.6 min (+154s)` | 2 | `100.0%` |
| **Route 77** | `+0.6 min (+36.5s)` | `+1.0 min (+61s)` | 1 | `100.0%` |
| **Route 76** | `+0.5 min (+32.0s)` | `+1.6 min (+96s)` | 3 | `100.0%` |
| **Route 15** | `+0.3 min (+21.0s)` | `+0.3 min (+21s)` | 1 | `100.0%` |
| **Route 9** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 5 | `100.0%` |
| **Route 13** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 75** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 35** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |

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
| `t8B0-b87-sl3-v44` | Route 52 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t8B6-b9B-sl3-v44` | Route 15 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `t8B9-bDF-sl3-v44` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:52` | `9.68%` | `92.86%` | 31 | 20 | `+17.2s` |
| `2026-12-23 06:32:07` | `3.33%` | `91.38%` | 60 | 28 | `+15.8s` |
| `2026-12-23 06:00:44` | `0.0%` | `93.75%` | 96 | 33 | `+16.4s` |
| `2026-12-23 05:30:37` | `0.76%` | `93.08%` | 131 | 37 | `+11.1s` |
| `2026-12-23 05:01:53` | `0.0%` | `95.18%` | 166 | 39 | `+22.8s` |
| `2026-12-23 04:30:42` | `1.54%` | `97.16%` | 214 | 45 | `+23.7s` |
| `2026-12-23 04:01:43` | `0.49%` | `94.69%` | 246 | 51 | `+35.2s` |
| `2026-12-23 03:30:39` | `1.3%` | `96.0%` | 278 | 56 | `+25.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:52.416000+00:00`.*
