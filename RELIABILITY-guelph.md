# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-02T07:00:17.651000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`76.56%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `640` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `3` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `490` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 490 | 76.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 144 | 22.5% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 2991** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3002** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3001** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2992** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3013** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2997** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3005** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3014** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3017** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `479394` | Route 2994 | `05:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479401` | Route 2994 | `08:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `479403` | Route 2994 | `09:29:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478899` | Route 2992 | `18:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478673` | Route 2991 | `21:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478635` | Route 2991 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478674` | Route 2991 | `22:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478634` | Route 2991 | `21:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478618` | Route 2991 | `13:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478656` | Route 2991 | `13:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478615` | Route 2991 | `12:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478614` | Route 2991 | `11:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478653` | Route 2991 | `11:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478613` | Route 2991 | `11:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `478884` | Route 2992 | `13:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 07:00:17` | `76.56%` | `0.0%` | 640 | 3 | `+0.0s` |
| `2026-12-02 06:30:18` | `76.44%` | `0.0%` | 641 | 2 | `+0.0s` |
| `2026-12-02 06:00:18` | `75.7%` | `0.0%` | 646 | 4 | `+0.0s` |
| `2026-12-02 05:30:19` | `71.28%` | `0.0%` | 679 | 31 | `+0.0s` |
| `2026-12-02 05:00:18` | `17.11%` | `0.0%` | 76 | 33 | `+0.0s` |
| `2026-12-02 04:30:18` | `26.32%` | `0.0%` | 95 | 33 | `+0.0s` |
| `2026-12-02 04:00:20` | `33.64%` | `0.0%` | 110 | 33 | `+0.0s` |
| `2026-12-02 03:30:17` | `39.84%` | `0.0%` | 123 | 33 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.651000+00:00`.*
