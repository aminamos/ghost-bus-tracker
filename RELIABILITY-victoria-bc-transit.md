# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Victoria Regional Transit System)** in **Victoria, BC** (Capital Regional District, British Columbia).
> **Transit System:** BC Transit | **Location:** Victoria, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:51.864000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`42.03%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`90.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `69` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `42` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `29` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+43.5s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+27.0s` (`+0.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 52.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 5.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 29 | 42.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 24-VIC** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 30-VIC** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 61-VIC** | 4 | 1 | 3 | **`75.0%`** | `100.0%` | `+1.5 min` |
| **Route 6-VIC** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.0s` |
| **Route 7N-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+2.5 min` |
| **Route 31-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+1.4 min` |
| **Route 4-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+2.0 min` |
| **Route 15-VIC** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+1.5 min` |
| **Route 28-VIC** | 4 | 2 | 2 | **`50.0%`** | `50.0%` | `-48.0s` |
| **Route 26-VIC** | 5 | 3 | 2 | **`40.0%`** | `100.0%` | `+2.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 7N-VIC** | `+2.5 min (+149.0s)` | `+3.3 min (+199s)` | 2 | `100.0%` |
| **Route 6A-VIC** | `+2.4 min (+146.0s)` | `+2.4 min (+146s)` | 1 | `100.0%` |
| **Route 26-VIC** | `+2.0 min (+119.3s)` | `+4.0 min (+240s)` | 3 | `100.0%` |
| **Route 4-VIC** | `+2.0 min (+118.0s)` | `+2.4 min (+142s)` | 2 | `100.0%` |
| **Route 61-VIC** | `+1.5 min (+90.0s)` | `+1.5 min (+90s)` | 1 | `100.0%` |
| **Route 15-VIC** | `+1.5 min (+88.5s)` | `+2.8 min (+167s)` | 2 | `100.0%` |
| **Route 31-VIC** | `+1.4 min (+83.5s)` | `+2.1 min (+125s)` | 2 | `100.0%` |
| **Route 25-VIC** | `+1.2 min (+72.0s)` | `+1.9 min (+117s)` | 2 | `100.0%` |
| **Route 95-VIC** | `+0.9 min (+55.0s)` | `+1.6 min (+94s)` | 3 | `100.0%` |
| **Route 14-VIC** | `+0.9 min (+51.3s)` | `+2.1 min (+127s)` | 3 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 26-VIC** | ~31.0m | ~31.0m | **`+0.0 min`** | `94.9 / 100` |
| **Route 11-VIC** | ~45.0m | ~45.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 14-VIC** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.2 / 100` |
| **Route 28-VIC** | ~40.0m | ~40.0m | **`+0.0 min`** | `98.0 / 100` |
| **Route 72A-VIC** | ~60.0m | ~60.0m | **`+0.0 min`** | `98.5 / 100` |
| **Route 11-VIC** | ~44.0m | ~44.0m | **`+0.0 min`** | `99.1 / 100` |
| **Route 95-VIC** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.4 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `11910755:14573087:14591092` | Route 4-VIC | `24:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910256:14587051:14595166` | Route 61-VIC | `24:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909825:14583623:14828230` | Route 24-VIC | `24:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910912:14547134:14591797` | Route 15-VIC | `24:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11908283:14568832:14595255` | Route 7N-VIC | `24:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11908253:14555650:14829296` | Route 21N-VIC | `24:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910253:14530888:14595166` | Route 61-VIC | `24:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910079:14580889:14827503` | Route 30-VIC | `24:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909827:14561230:14829137` | Route 24-VIC | `24:31:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909143:14542318:14591288` | Route 28-VIC | `24:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11911070:14587043:14828426` | Route 26-VIC | `24:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11909679:14533053:14591492` | Route 6-VIC | `24:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910481:14588759:14827446` | Route 70X-VIC | `24:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910080:14559419:14827503` | Route 31-VIC | `24:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11910911:14588345:14592832` | Route 26-VIC | `24:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:51` | `42.03%` | `90.0%` | 69 | 42 | `+43.5s` |
| `2026-12-23 06:31:53` | `54.17%` | `97.73%` | 96 | 46 | `+45.7s` |
| `2026-12-23 06:00:43` | `64.12%` | `93.62%` | 131 | 50 | `+65.6s` |
| `2026-12-23 05:30:37` | `66.67%` | `88.89%` | 162 | 58 | `+80.0s` |
| `2026-12-23 05:01:38` | `64.8%` | `90.48%` | 179 | 71 | `+76.2s` |
| `2026-12-23 04:30:41` | `64.42%` | `91.89%` | 208 | 81 | `+45.1s` |
| `2026-12-23 04:01:27` | `65.38%` | `92.59%` | 234 | 86 | `+32.8s` |
| `2026-12-23 03:30:38` | `65.68%` | `90.32%` | 271 | 100 | `+57.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:51.864000+00:00`.*
