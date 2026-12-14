# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Victoria Regional Transit System)** in **Victoria, BC** (Capital Regional District, British Columbia).
> **Transit System:** BC Transit | **Location:** Victoria, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:01:20.864000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`17.86%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`95.65%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `28` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `30` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `5` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+64.4s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+18.0s` (`+0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 22 | 78.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 3.6% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 5 | 17.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 6-VIC** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+0.0s` |
| **Route 27-VIC** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+1.1 min` |
| **Route 7N-VIC** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+3.1 min` |
| **Route 28-VIC** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0s` |
| **Route 95-VIC** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 31-VIC** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 11-VIC** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.2 min` |
| **Route 4-VIC** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 14-VIC** | `+4.2 min (+249.0s)` | `+4.2 min (+249s)` | 1 | `100.0%` |
| **Route 7N-VIC** | `+3.1 min (+184.0s)` | `+3.1 min (+184s)` | 1 | `100.0%` |
| **Route 11-VIC** | `+2.2 min (+132.5s)` | `+4.1 min (+247s)` | 2 | `100.0%` |
| **Route 25-VIC** | `+2.1 min (+127.0s)` | `+2.1 min (+127s)` | 1 | `100.0%` |
| **Route 75-VIC** | `+1.9 min (+116.0s)` | `+1.9 min (+116s)` | 1 | `100.0%` |
| **Route 4-VIC** | `+1.4 min (+83.5s)` | `+2.8 min (+167s)` | 2 | `100.0%` |
| **Route 31-VIC** | `+1.3 min (+78.5s)` | `+1.5 min (+89s)` | 2 | `100.0%` |
| **Route 95-VIC** | `+1.3 min (+78.3s)` | `+2.7 min (+163s)` | 3 | `100.0%` |
| **Route 27-VIC** | `+1.1 min (+68.0s)` | `+1.1 min (+68s)` | 1 | `100.0%` |
| **Route 70-VIC** | `+0.1 min (+9.0s)` | `+0.1 min (+9s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 95-VIC** | ~35.0m | ~35.0m | **`+0.0 min`** | `98.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `11901016:14564227:14829498` | Route 27-VIC | `24:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11899915:14571346:14594632` | Route 6-VIC | `24:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11899566:14566932:14593191` | Route 7N-VIC | `24:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11900327:14540485:14827179` | Route 30-VIC | `24:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `11901463:14575808:14829450` | Route 70X-VIC | `24:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:01:20` | `17.86%` | `95.65%` | 28 | 30 | `+64.4s` |
| `2026-12-14 06:31:38` | `38.18%` | `94.12%` | 55 | 39 | `+81.4s` |
| `2026-12-14 06:01:22` | `48.81%` | `88.37%` | 84 | 45 | `+56.3s` |
| `2026-12-14 05:30:43` | `60.53%` | `95.56%` | 114 | 47 | `+64.1s` |
| `2026-12-14 05:01:38` | `65.22%` | `93.75%` | 138 | 49 | `+53.2s` |
| `2026-12-14 04:31:36` | `66.67%` | `94.55%` | 165 | 60 | `+46.3s` |
| `2026-12-14 04:00:39` | `64.09%` | `93.85%` | 181 | 68 | `+37.6s` |
| `2026-12-14 03:31:23` | `66.5%` | `94.03%` | 200 | 77 | `+50.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:01:20.864000+00:00`.*
