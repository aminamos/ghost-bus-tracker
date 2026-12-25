# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:17.837000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`4.88%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`61.54%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `41` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+41.3s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+2.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 24 | 58.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 26.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 7.3% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 2.4% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 4.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 18** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+0.9 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-437.5s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-69.5s` |
| **Route 4** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-114.5s` |
| **Route 62** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 63** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.8 min` |
| **Route 64** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `-182.5s` |
| **Route 68** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 906** | 8 | 1 | 0 | **`0.0%`** | `100.0%` | `-0.1s` |
| **Route 921** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+3.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 54** | `+25.2 min (+1510.0s)` | `+25.2 min (+1510s)` | 1 | `0.0%` |
| **Route 2** | `+7.9 min (+472.0s)` | `+7.9 min (+472s)` | 1 | `0.0%` |
| **Route 5** | `+6.5 min (+393.0s)` | `+6.5 min (+393s)` | 1 | `0.0%` |
| **Route 923** | `+5.0 min (+298.0s)` | `+5.0 min (+298s)` | 1 | `100.0%` |
| **Route 63** | `+3.8 min (+229.5s)` | `+4.6 min (+275s)` | 2 | `100.0%` |
| **Route 921** | `+3.2 min (+192.0s)` | `+5.5 min (+332s)` | 2 | `50.0%` |
| **Route 11** | `+1.4 min (+84.0s)` | `+1.4 min (+84s)` | 1 | `100.0%` |
| **Route 36** | `+1.3 min (+78.0s)` | `+1.3 min (+78s)` | 1 | `100.0%` |
| **Route 68** | `+1.0 min (+62.0s)` | `+2.8 min (+165s)` | 2 | `100.0%` |
| **Route 18** | `+0.9 min (+55.0s)` | `+0.9 min (+55s)` | 1 | `100.0%` |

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
| `939560` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `906729` | Route 724 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:17` | `4.88%` | `61.54%` | 41 | 30 | `+41.3s` |
| `2026-12-25 06:30:17` | `5.33%` | `81.69%` | 75 | 51 | `+101.8s` |
| `2026-12-25 06:00:17` | `6.14%` | `72.9%` | 121 | 73 | `+125.6s` |
| `2026-12-25 05:30:17` | `9.68%` | `68.57%` | 162 | 95 | `+135.2s` |
| `2026-12-25 05:00:18` | `10.27%` | `67.47%` | 192 | 109 | `+118.5s` |
| `2026-12-25 04:30:17` | `11.57%` | `71.2%` | 224 | 117 | `+146.5s` |
| `2026-12-25 04:00:17` | `13.22%` | `70.56%` | 236 | 126 | `+138.9s` |
| `2026-12-25 03:30:17` | `13.95%` | `71.17%` | 266 | 137 | `+148.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:17.837000+00:00`.*
