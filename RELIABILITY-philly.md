# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southeastern Pennsylvania Transportation Authority** in **Philadelphia, PA** (Greater Philadelphia / Delaware Valley, Pennsylvania).
> **Transit System:** SEPTA | **Location:** Philadelphia, PA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:18.000000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`75.34%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `811` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `533` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `611` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 611 | 75.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 38 | 4.7% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route L1** | 103 | 0 | 103 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 88** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 64** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 16** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 4** | 33 | 0 | 33 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 120** | 14 | 0 | 14 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 31** | 47 | 0 | 46 | **`97.87%`** | `0.0%` | `+0.0s` |
| **Route 40** | 40 | 1 | 39 | **`97.5%`** | `0.0%` | `+0.0s` |
| **Route 26** | 36 | 1 | 35 | **`97.22%`** | `0.0%` | `+0.0s` |
| **Route 55** | 37 | 2 | 35 | **`94.59%`** | `0.0%` | `+0.0s` |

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
| `878735` | Route 40 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `869435` | Route 16 | `25:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `993974` | Route 4 | `25:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977352` | Route 47 | `02:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `877215` | Route 37 | `02:21:00` | `SCHEDULED` | Assigned vehicle block_7351_schedBasedVehicle is missing from active GPS transponder fleet |
| `889230` | Route 63 | `02:30:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `886150` | Route 56 | `02:33:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |
| `938237` | Route 108 | `02:40:00` | `SCHEDULED` | Assigned vehicle block_4355_schedBasedVehicle is missing from active GPS transponder fleet |
| `879677` | Route 42 | `02:46:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977354` | Route 47 | `03:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `889236` | Route 63 | `03:06:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `886140` | Route 56 | `03:17:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |
| `977355` | Route 47 | `03:31:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `879675` | Route 42 | `03:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977356` | Route 47 | `04:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:18` | `75.34%` | `0.0%` | 811 | 533 | `+0.0s` |
| `2026-11-29 06:30:18` | `72.94%` | `0.0%` | 850 | 561 | `+0.0s` |
| `2026-11-29 06:00:17` | `70.81%` | `0.0%` | 901 | 574 | `+0.0s` |
| `2026-11-29 05:30:17` | `70.52%` | `0.0%` | 909 | 588 | `+0.0s` |
| `2026-11-29 05:00:18` | `67.27%` | `0.0%` | 947 | 596 | `+0.0s` |
| `2026-11-29 04:30:17` | `65.0%` | `0.0%` | 940 | 609 | `+0.0s` |
| `2026-11-29 04:00:18` | `60.56%` | `0.0%` | 994 | 635 | `+0.0s` |
| `2026-11-29 03:30:17` | `58.58%` | `0.0%` | 1026 | 671 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:18.000000+00:00`.*
