# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southeastern Pennsylvania Transportation Authority** in **Philadelphia, PA** (Greater Philadelphia / Delaware Valley, Pennsylvania).
> **Transit System:** SEPTA | **Location:** Philadelphia, PA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-30T07:00:19.220000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`89.64%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1757` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `702` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1575` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1575 | 89.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 10 | 0.6% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route L1** | 166 | 0 | 166 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 65** | 97 | 0 | 97 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 88** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 47 | 0 | 47 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 114** | 44 | 0 | 44 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 103** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 120** | 18 | 0 | 18 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 30** | 15 | 0 | 15 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 128** | 13 | 0 | 13 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 97** | 12 | 0 | 12 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `878827` | Route 40 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `976471` | Route 79 | `01:56:00` | `SCHEDULED` | Assigned vehicle block_7602_schedBasedVehicle is missing from active GPS transponder fleet |
| `966794` | Route 63 | `02:32:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `957309` | Route 108 | `02:40:00` | `SCHEDULED` | Assigned vehicle block_4355_schedBasedVehicle is missing from active GPS transponder fleet |
| `963444` | Route 42 | `02:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `996723` | Route 47 | `02:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `966892` | Route 63 | `03:18:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `996724` | Route 47 | `03:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `996725` | Route 47 | `03:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `963442` | Route 42 | `03:58:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `996726` | Route 47 | `04:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `980161` | Route L1 | `04:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `998660` | Route 4 | `04:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `870890` | Route 2 | `04:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `963771` | Route 31 | `04:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-30 07:00:19` | `89.64%` | `0.0%` | 1757 | 702 | `+0.0s` |
| `2026-11-30 06:30:17` | `88.22%` | `0.0%` | 1800 | 708 | `+0.0s` |
| `2026-11-30 06:00:17` | `86.88%` | `0.0%` | 1860 | 720 | `+0.0s` |
| `2026-11-30 05:30:17` | `86.45%` | `0.0%` | 1882 | 695 | `+0.0s` |
| `2026-11-30 05:00:17` | `84.35%` | `0.0%` | 1910 | 663 | `+0.0s` |
| `2026-11-30 04:30:18` | `83.16%` | `0.0%` | 1900 | 637 | `+0.0s` |
| `2026-11-30 04:00:18` | `81.22%` | `0.0%` | 1928 | 656 | `+0.0s` |
| `2026-11-30 03:30:17` | `80.94%` | `0.0%` | 1931 | 657 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:19.220000+00:00`.*
