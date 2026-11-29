# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-29T06:00:17.440000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`1.86%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`69.62%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `161` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `158` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+51.6s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+21.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 110 | 68.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 38 | 23.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 9 | 5.6% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 0.6% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 1.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 724** | 4 | 2 | 1 | **`25.0%`** | `100.0%` | `-8.0s` |
| **Route 64** | 7 | 4 | 1 | **`14.29%`** | `83.33%` | `+0.5 min` |
| **Route 18** | 8 | 6 | 1 | **`12.5%`** | `85.71%` | `+1.9 min` |
| **Route 10** | 3 | 2 | 0 | **`0.0%`** | `33.33%` | `+2.9 min` |
| **Route 11** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `+0.7 min` |
| **Route 14** | 4 | 4 | 0 | **`0.0%`** | `25.0%` | `+10.7 min` |
| **Route 17** | 6 | 4 | 0 | **`0.0%`** | `66.67%` | `-33.3s` |
| **Route 2** | 5 | 3 | 0 | **`0.0%`** | `80.0%` | `+0.7 min` |
| **Route 22** | 5 | 4 | 0 | **`0.0%`** | `40.0%` | `+2.0 min` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `100.0%` | `+2.7 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 14** | `+10.7 min (+639.2s)` | `+36.1 min (+2168s)` | 4 | `25.0%` |
| **Route 65** | `+6.5 min (+387.0s)` | `+8.1 min (+486s)` | 1 | `50.0%` |
| **Route 925** | `+3.1 min (+186.7s)` | `+10.2 min (+611s)` | 4 | `83.33%` |
| **Route 10** | `+2.9 min (+175.0s)` | `+6.1 min (+366s)` | 2 | `33.33%` |
| **Route 3** | `+2.7 min (+160.4s)` | `+4.1 min (+245s)` | 5 | `100.0%` |
| **Route 902** | `+2.5 min (+150.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 54** | `+2.5 min (+149.5s)` | `+6.0 min (+359s)` | 4 | `25.0%` |
| **Route 904** | `+2.4 min (+141.7s)` | `+4.9 min (+295s)` | 3 | `100.0%` |
| **Route 903** | `+2.4 min (+141.0s)` | `+2.4 min (+141s)` | 1 | `100.0%` |
| **Route 71** | `+2.1 min (+126.0s)` | `+2.3 min (+140s)` | 1 | `100.0%` |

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
| `932604` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `788585` | Route 64 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `906729` | Route 724 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 06:00:17` | `1.86%` | `69.62%` | 161 | 158 | `+51.6s` |
| `2026-11-29 05:30:17` | `3.29%` | `73.3%` | 213 | 206 | `+81.2s` |
| `2026-11-29 05:00:18` | `3.88%` | `75.3%` | 258 | 247 | `+75.3s` |
| `2026-11-29 04:30:17` | `4.53%` | `77.89%` | 309 | 294 | `+92.6s` |
| `2026-11-29 03:30:17` | `6.57%` | `77.69%` | 396 | 363 | `+102.3s` |
| `2026-11-29 03:00:18` | `7.44%` | `77.49%` | 430 | 391 | `+88.5s` |
| `2026-11-29 02:30:18` | `7.86%` | `78.55%` | 458 | 415 | `+88.2s` |
| `2026-11-29 01:30:17` | `6.81%` | `72.88%` | 529 | 483 | `+101.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T06:00:17.440000+00:00`.*
