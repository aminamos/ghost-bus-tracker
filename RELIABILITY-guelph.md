# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-07T07:00:18.153000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`85.29%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `979` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `835` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 835 | 85.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 144 | 14.7% |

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
| **Route 3013** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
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
| `484076` | Route 3014 | `11:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484077` | Route 3014 | `11:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484078` | Route 3014 | `10:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484079` | Route 3014 | `10:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484080` | Route 3014 | `09:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484081` | Route 3014 | `09:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484082` | Route 3014 | `08:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484083` | Route 3014 | `08:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484084` | Route 3014 | `07:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484085` | Route 3014 | `07:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484086` | Route 3014 | `06:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484087` | Route 3014 | `06:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484088` | Route 3014 | `05:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `483753` | Route 3013 | `24:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `483754` | Route 3013 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:18` | `85.29%` | `0.0%` | 979 | 0 | `+0.0s` |
| `2026-12-07 06:30:21` | `84.94%` | `0.0%` | 983 | 1 | `+0.0s` |
| `2026-12-07 06:00:19` | `84.51%` | `0.0%` | 988 | 2 | `+0.0s` |
| `2026-12-07 05:30:17` | `84.17%` | `0.0%` | 992 | 2 | `+0.0s` |
| `2026-12-07 05:00:19` | `0.0%` | `0.0%` | 5 | 2 | `+0.0s` |
| `2026-12-07 04:30:18` | `0.0%` | `0.0%` | 8 | 2 | `+0.0s` |
| `2026-12-07 04:00:17` | `0.0%` | `0.0%` | 11 | 2 | `+0.0s` |
| `2026-12-07 03:30:17` | `0.0%` | `0.0%` | 16 | 4 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:18.153000+00:00`.*
