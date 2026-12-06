# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southeastern Pennsylvania Transportation Authority** in **Philadelphia, PA** (Greater Philadelphia / Delaware Valley, Pennsylvania).
> **Transit System:** SEPTA | **Location:** Philadelphia, PA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.475000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`75.5%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `800` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `552` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `604` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 604 | 75.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 29 | 3.6% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route L1** | 103 | 0 | 103 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 88** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 12** | 43 | 0 | 43 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 64** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 31** | 47 | 1 | 46 | **`97.87%`** | `0.0%` | `+0.0s` |
| **Route 26** | 36 | 1 | 35 | **`97.22%`** | `0.0%` | `+0.0s` |
| **Route 4** | 33 | 1 | 32 | **`96.97%`** | `0.0%` | `+0.0s` |
| **Route 16** | 40 | 2 | 38 | **`95.0%`** | `0.0%` | `+0.0s` |
| **Route 40** | 40 | 2 | 38 | **`95.0%`** | `0.0%` | `+0.0s` |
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
| `977303` | Route 47 | `01:57:00` | `SCHEDULED` | Assigned vehicle block_7902_schedBasedVehicle is missing from active GPS transponder fleet |
| `877215` | Route 37 | `02:21:00` | `SCHEDULED` | Assigned vehicle block_7351_schedBasedVehicle is missing from active GPS transponder fleet |
| `889230` | Route 63 | `02:30:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `886150` | Route 56 | `02:33:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |
| `938237` | Route 108 | `02:40:00` | `SCHEDULED` | Assigned vehicle block_4355_schedBasedVehicle is missing from active GPS transponder fleet |
| `977294` | Route 47 | `02:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `889236` | Route 63 | `03:06:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `886140` | Route 56 | `03:17:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |
| `977343` | Route 47 | `03:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977342` | Route 47 | `03:58:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977306` | Route 47 | `04:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `981388` | Route L1 | `04:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `977333` | Route 47 | `04:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `981389` | Route L1 | `04:58:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `874028` | Route 26 | `05:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `75.5%` | `0.0%` | 800 | 552 | `+0.0s` |
| `2026-12-06 06:30:17` | `72.49%` | `0.0%` | 847 | 583 | `+0.0s` |
| `2026-12-06 06:00:17` | `71.82%` | `0.0%` | 887 | 596 | `+0.0s` |
| `2026-12-06 05:30:17` | `71.08%` | `0.0%` | 913 | 622 | `+0.0s` |
| `2026-12-06 05:00:17` | `68.58%` | `0.0%` | 939 | 620 | `+0.0s` |
| `2026-12-06 04:30:17` | `63.97%` | `0.0%` | 963 | 633 | `+0.0s` |
| `2026-12-06 04:00:17` | `60.12%` | `0.0%` | 1008 | 653 | `+0.0s` |
| `2026-12-06 03:30:17` | `58.51%` | `0.0%` | 1034 | 693 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.475000+00:00`.*
