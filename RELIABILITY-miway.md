# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:46.293000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.47%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`88.55%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `232` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `53` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `5` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-7.8s` (`-0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 201 | 86.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 24 | 10.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.9% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 2.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17** | 76 | 3 | 4 | **`50.0%`** | `97.22%` | `-2.8s` |
| **Route 23** | 51 | 2 | 1 | **`33.33%`** | `98.0%` | `-1.3s` |
| **Route 42** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-21.0s` |
| **Route 1** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `-184.0s` |
| **Route 26** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+1.8 min` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-53.7s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-155.0s` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-12.0s` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+1.5 min` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 26** | `+1.8 min (+105.2s)` | `+6.5 min (+390s)` | 4 | `75.0%` |
| **Route 11** | `+1.5 min (+89.5s)` | `+6.1 min (+364s)` | 2 | `0.0%` |
| **Route 6** | `+1.4 min (+81.0s)` | `+2.9 min (+174s)` | 2 | `100.0%` |
| **Route 36** | `+0.8 min (+47.0s)` | `+1.0 min (+60s)` | 2 | `100.0%` |
| **Route 61** | `+0.5 min (+32.0s)` | `+2.2 min (+132s)` | 4 | `75.0%` |
| **Route 51** | `+0.4 min (+25.0s)` | `+2.2 min (+135s)` | 2 | `50.0%` |
| **Route 10** | `+0.3 min (+21.0s)` | `+0.3 min (+21s)` | 1 | `100.0%` |
| **Route 103** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 0 | `100.0%` |
| **Route 23** | `-0.0 min (-1.3s)` | `+0.0 min (+0s)` | 2 | `98.0%` |
| **Route 2** | `-0.0 min (-2.3s)` | `+0.8 min (+46s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 42** | ~15.0m | ~15.0m | **`+0.0 min`** | `84.1 / 100` |
| **Route 26** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.3 / 100` |
| **Route 61** | ~20.0m | ~20.0m | **`+0.0 min`** | `94.4 / 100` |
| **Route 7** | ~35.0m | ~35.0m | **`+0.0 min`** | `97.1 / 100` |
| **Route 35** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.2 / 100` |
| **Route 26** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.4 / 100` |
| **Route 3** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 1** | ~1407.0m | ~1407.0m | **`+0.0 min`** | `99.9 / 100` |
| **Route 17** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.7 / 100` |
| **Route 23** | ~25.0m | ~25.0m | **`+0.0 min`** | `99.4 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30847415` | Route 17 | `03:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30847390` | Route 17 | `03:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30847426` | Route 17 | `02:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30847427` | Route 17 | `03:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30847747` | Route 23 | `26:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:46` | `8.47%` | `88.55%` | 232 | 53 | `-7.8s` |
| `2026-12-23 06:00:37` | `7.0%` | `85.28%` | 275 | 91 | `-19.6s` |
| `2026-12-23 05:30:34` | `6.42%` | `48.65%` | 109 | 100 | `-91.6s` |
| `2026-12-23 04:30:35` | `7.3%` | `42.86%` | 140 | 127 | `+3.7s` |
| `2026-12-23 03:30:36` | `5.62%` | `76.92%` | 169 | 150 | `-31.9s` |
| `2026-12-23 03:00:38` | `5.62%` | `86.67%` | 189 | 168 | `-30.6s` |
| `2026-12-23 02:30:40` | `5.91%` | `78.95%` | 199 | 174 | `-44.9s` |
| `2026-12-23 01:30:50` | `5.91%` | `88.89%` | 239 | 207 | `-10.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:46.293000+00:00`.*
