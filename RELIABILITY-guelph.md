# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:19.306000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`83.31%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `863` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `719` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 719 | 83.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 144 | 16.7% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3016** | 103 | 0 | 103 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3015** | 98 | 0 | 98 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3002** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3001** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2991** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3006** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2992** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2997** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3009** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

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
| `485441` | Route 3019 | `26:46:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485436` | Route 3019 | `26:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485439` | Route 3019 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485434` | Route 3019 | `25:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485437` | Route 3019 | `25:26:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485432` | Route 3019 | `25:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `480260` | Route 2997 | `24:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481547` | Route 3002 | `24:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481508` | Route 3002 | `24:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `480258` | Route 2997 | `23:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481545` | Route 3002 | `23:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481506` | Route 3002 | `23:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `480256` | Route 2997 | `22:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481543` | Route 3002 | `22:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `481504` | Route 3002 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:19` | `83.31%` | `0.0%` | 863 | 0 | `+0.0s` |
| `2026-12-08 06:30:21` | `83.03%` | `0.0%` | 866 | 0 | `+0.0s` |
| `2026-12-08 06:00:18` | `82.45%` | `0.0%` | 872 | 2 | `+0.0s` |
| `2026-12-08 05:30:21` | `78.24%` | `0.0%` | 910 | 32 | `+0.0s` |
| `2026-12-08 05:00:20` | `18.92%` | `0.0%` | 74 | 33 | `+0.0s` |
| `2026-12-08 04:30:20` | `30.53%` | `0.0%` | 95 | 33 | `+0.0s` |
| `2026-12-08 04:00:17` | `37.5%` | `0.0%` | 112 | 33 | `+0.0s` |
| `2026-12-08 03:30:19` | `43.51%` | `0.0%` | 131 | 33 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:19.306000+00:00`.*
