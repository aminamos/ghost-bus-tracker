# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **C-TRAN** in **Vancouver, WA** (Clark County, Washington).
> **Transit System:** C-TRAN | **Location:** Vancouver, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:01:20.701000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`61.54%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `26` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `10` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `16` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+92.4s` (`+1.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+49.0s` (`+0.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 10 | 38.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 16 | 61.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 065** | 4 | 1 | 3 | **`75.0%`** | `100.0%` | `+0.0s` |
| **Route 034** | 4 | 1 | 3 | **`75.0%`** | `100.0%` | `+0.0s` |
| **Route 050** | 6 | 2 | 4 | **`66.67%`** | `100.0%` | `+2.8 min` |
| **Route 060** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.8 min` |
| **Route 051** | 6 | 3 | 3 | **`50.0%`** | `100.0%` | `+2.3 min` |
| **Route 071** | 3 | 2 | 1 | **`33.33%`** | `100.0%` | `+1.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 050** | `+2.8 min (+167.0s)` | `+4.8 min (+285s)` | 2 | `100.0%` |
| **Route 051** | `+2.3 min (+135.3s)` | `+4.9 min (+292s)` | 3 | `100.0%` |
| **Route 071** | `+1.1 min (+67.5s)` | `+1.6 min (+93s)` | 2 | `100.0%` |
| **Route 060** | `+0.8 min (+49.0s)` | `+0.8 min (+49s)` | 1 | `100.0%` |
| **Route 065** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 034** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 051** | ~2.0m | ~2.0m | **`+0.0 min`** | `0.0 / 100` |
| **Route 050** | ~5.0m | ~5.0m | **`+0.0 min`** | `60.7 / 100` |
| **Route 071** | ~15.0m | ~15.0m | **`+0.0 min`** | `97.2 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `758002` | Route 050 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758736` | Route 065 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758416` | Route 071 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `759910` | Route 060 | `23:46:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `757813` | Route 051 | `23:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758772` | Route 065 | `23:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `757812` | Route 051 | `23:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758667` | Route 034 | `23:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `760032` | Route 060 | `23:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758065` | Route 050 | `23:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `757753` | Route 051 | `23:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758003` | Route 050 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758735` | Route 065 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758700` | Route 034 | `23:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `758064` | Route 050 | `23:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:01:20` | `61.54%` | `100.0%` | 26 | 10 | `+92.4s` |
| `2026-12-14 06:31:37` | `62.07%` | `81.82%` | 29 | 11 | `+66.7s` |
| `2026-12-14 06:01:21` | `64.71%` | `83.33%` | 34 | 13 | `+61.6s` |
| `2026-12-14 05:30:42` | `62.22%` | `76.47%` | 45 | 18 | `+125.6s` |
| `2026-12-14 05:01:35` | `62.26%` | `90.0%` | 53 | 21 | `+118.0s` |
| `2026-12-14 04:31:34` | `65.08%` | `86.36%` | 63 | 23 | `+74.5s` |
| `2026-12-14 04:00:39` | `57.75%` | `83.33%` | 71 | 29 | `+98.9s` |
| `2026-12-14 03:31:22` | `57.5%` | `88.24%` | 82 | 32 | `+46.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:01:20.701000+00:00`.*
