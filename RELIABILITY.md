# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-01T07:00:17.465000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`61.82%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `68` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `55` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+12.2s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-9.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 34 | 50.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 18 | 26.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 4.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 13 | 19.1% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-47.0s` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-64.5s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.8 min` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+5.3 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `-12.8s` |
| **Route 323** | 13 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 18** | `+5.3 min (+318.3s)` | `+8.4 min (+502s)` | 3 | `33.33%` |
| **Route 923** | `+3.7 min (+222.3s)` | `+6.8 min (+408s)` | 2 | `66.67%` |
| **Route 921** | `+1.6 min (+96.0s)` | `+3.1 min (+184s)` | 2 | `100.0%` |
| **Route 922** | `+1.6 min (+94.2s)` | `+4.5 min (+268s)` | 4 | `75.0%` |
| **Route 925** | `+1.4 min (+86.0s)` | `+2.1 min (+129s)` | 2 | `100.0%` |
| **Route 11** | `+0.9 min (+54.5s)` | `+2.0 min (+121s)` | 2 | `100.0%` |
| **Route 17** | `+0.8 min (+45.7s)` | `+3.6 min (+214s)` | 3 | `66.67%` |
| **Route 36** | `+0.4 min (+26.5s)` | `+1.0 min (+61s)` | 2 | `100.0%` |
| **Route 924** | `+0.4 min (+24.3s)` | `+3.0 min (+181s)` | 3 | `66.67%` |
| **Route 22** | `+0.4 min (+21.5s)` | `+0.8 min (+49s)` | 2 | `100.0%` |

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
| `2026-12-01 07:00:17` | `0.0%` | `61.82%` | 68 | 55 | `+12.2s` |
| `2026-12-01 06:30:17` | `0.0%` | `61.32%` | 119 | 106 | `+2.8s` |
| `2026-12-01 05:00:17` | `4.33%` | `55.78%` | 277 | 251 | `-27.2s` |
| `2026-12-01 03:00:17` | `8.33%` | `61.23%` | 480 | 411 | `-4.5s` |
| `2026-12-01 02:30:17` | `7.92%` | `63.86%` | 518 | 440 | `+9.9s` |
| `2026-12-01 02:00:18` | `7.71%` | `62.01%` | 571 | 487 | `+3.0s` |
| `2026-12-01 01:00:17` | `6.73%` | `57.07%` | 698 | 594 | `-7.2s` |
| `2026-12-01 00:00:18` | `7.3%` | `58.22%` | 836 | 730 | `+9.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:17.465000+00:00`.*
