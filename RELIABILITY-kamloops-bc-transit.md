# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Kamloops Transit System)** in **Kamloops, BC** (Kamloops Metropolitan Area, British Columbia).
> **Transit System:** BC Transit | **Location:** Kamloops, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:45.866000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`60.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `20` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `8` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `12` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+112.2s` (`+1.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+33.5s` (`+0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 7 | 35.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 5.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 12 | 60.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 7-KAM** | 6 | 1 | 5 | **`83.33%`** | `100.0%` | `-5.0s` |
| **Route 9-KAM** | 6 | 2 | 4 | **`66.67%`** | `100.0%` | `+0.6 min` |
| **Route 1-KAM** | 5 | 2 | 3 | **`60.0%`** | `100.0%` | `+1.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17-KAM** | `+10.0 min (+600.0s)` | `+10.0 min (+600s)` | 1 | `0.0%` |
| **Route 1-KAM** | `+1.9 min (+115.0s)` | `+3.0 min (+181s)` | 2 | `100.0%` |
| **Route 9-KAM** | `+0.6 min (+33.5s)` | `+0.7 min (+40s)` | 2 | `100.0%` |
| **Route 4-KAM** | `+0.1 min (+6.0s)` | `+0.1 min (+6s)` | 1 | `100.0%` |
| **Route 3-KAM** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 7-KAM** | `-0.1 min (-5.0s)` | `-0.1 min (-5s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9-KAM** | ~29.0m | ~29.0m | **`+0.0 min`** | `99.6 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2336036:14755499:14758276` | Route 1-KAM | `24:53:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336035:14752023:14758276` | Route 1-KAM | `24:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336482:14747594:14758902` | Route 7-KAM | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336491:14749463:14759161` | Route 7-KAM | `24:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336467:14752813:14758902` | Route 7-KAM | `24:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336166:14752922:14758728` | Route 9-KAM | `25:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336481:14751759:14758902` | Route 7-KAM | `24:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336466:14750865:14759161` | Route 7-KAM | `24:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336165:14747782:14758728` | Route 9-KAM | `24:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336232:14750710:14758728` | Route 9-KAM | `24:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336034:14751446:14758336` | Route 1-KAM | `24:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2336233:14751885:14758994` | Route 9-KAM | `24:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:45` | `60.0%` | `87.5%` | 20 | 8 | `+112.2s` |
| `2026-12-25 06:30:51` | `70.0%` | `88.89%` | 30 | 9 | `+70.3s` |
| `2026-12-25 06:00:43` | `75.68%` | `100.0%` | 37 | 10 | `+40.8s` |
| `2026-12-25 05:30:45` | `74.42%` | `90.91%` | 43 | 11 | `+42.4s` |
| `2026-12-25 05:01:38` | `76.6%` | `90.91%` | 47 | 14 | `+15.1s` |
| `2026-12-25 04:30:49` | `74.55%` | `71.43%` | 55 | 14 | `+58.2s` |
| `2026-12-25 04:00:36` | `75.44%` | `85.71%` | 57 | 15 | `+41.3s` |
| `2026-12-25 03:30:45` | `75.0%` | `70.59%` | 68 | 18 | `+72.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:45.866000+00:00`.*
