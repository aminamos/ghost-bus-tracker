# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:21.691000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`73.08%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `535` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `6` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `391` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 391 | 73.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 134 | 25.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3015** | 99 | 0 | 99 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3001** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3006** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3016** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2998** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2992** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3019** | 17 | 1 | 15 | **`88.24%`** | `0.0%` | `+0.0s` |
| **Route 3032** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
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
| `484579` | Route 3016 | `23:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484585` | Route 3016 | `21:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484591` | Route 3016 | `20:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484597` | Route 3016 | `18:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484603` | Route 3016 | `17:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484609` | Route 3016 | `15:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484574` | Route 3016 | `23:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484582` | Route 3016 | `22:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484589` | Route 3016 | `20:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484593` | Route 3016 | `19:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484601` | Route 3016 | `17:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484607` | Route 3016 | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484613` | Route 3016 | `14:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484618` | Route 3016 | `13:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `484624` | Route 3016 | `11:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 07:00:21` | `73.08%` | `0.0%` | 535 | 6 | `+0.0s` |
| `2026-12-12 06:30:17` | `73.32%` | `0.0%` | 536 | 4 | `+0.0s` |
| `2026-12-12 06:00:19` | `73.61%` | `0.0%` | 538 | 2 | `+0.0s` |
| `2026-12-12 05:30:19` | `69.16%` | `0.0%` | 574 | 30 | `+0.0s` |
| `2026-12-12 05:00:17` | `23.38%` | `0.0%` | 77 | 32 | `+0.0s` |
| `2026-12-12 04:30:17` | `28.72%` | `0.0%` | 94 | 32 | `+0.0s` |
| `2026-12-12 04:00:17` | `34.29%` | `0.0%` | 105 | 32 | `+0.0s` |
| `2026-12-12 03:30:17` | `38.98%` | `0.0%` | 118 | 33 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:21.691000+00:00`.*
