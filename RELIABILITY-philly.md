# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Southeastern Pennsylvania Transportation Authority** in **Philadelphia, PA** (Greater Philadelphia / Delaware Valley, Pennsylvania).
> **Transit System:** SEPTA | **Location:** Philadelphia, PA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:18.113000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`80.36%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1064` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `602` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `855` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 855 | 80.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 56 | 5.3% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route L1** | 103 | 0 | 103 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 88** | 60 | 0 | 60 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 64** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 48** | 24 | 0 | 24 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 38** | 18 | 0 | 18 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 44** | 11 | 0 | 11 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 77** | 10 | 0 | 10 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 94** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 97** | 5 | 0 | 5 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 24** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `964100` | Route 40 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `885574` | Route 55 | `25:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `963636` | Route 21 | `25:49:00` | `SCHEDULED` | Assigned vehicle 3050 is broadcasting off-schedule with no vehicle covering 963636 |
| `873309` | Route 24 | `25:55:00` | `SCHEDULED` | Assigned vehicle 3757 is missing from active GPS transponder fleet |
| `873336` | Route 24 | `26:23:00` | `SCHEDULED` | Assigned vehicle 3757 is missing from active GPS transponder fleet |
| `885571` | Route 55 | `27:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `895196` | Route B1_OWL | `02:07:00` | `SCHEDULED` | Assigned vehicle 3103 is broadcasting off-schedule with no vehicle covering 895196 |
| `877143` | Route 37 | `02:21:00` | `SCHEDULED` | Assigned vehicle block_7351_schedBasedVehicle is missing from active GPS transponder fleet |
| `889096` | Route 63 | `02:30:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `886050` | Route 56 | `02:33:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |
| `891392` | Route 68 | `02:35:00` | `SCHEDULED` | Assigned vehicle block_7851_schedBasedVehicle is missing from active GPS transponder fleet |
| `938143` | Route 108 | `02:40:00` | `SCHEDULED` | Assigned vehicle block_4355_schedBasedVehicle is missing from active GPS transponder fleet |
| `977151` | Route 47 | `02:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `889113` | Route 63 | `03:09:00` | `SCHEDULED` | Assigned vehicle block_7651_schedBasedVehicle is missing from active GPS transponder fleet |
| `885994` | Route 56 | `03:17:00` | `SCHEDULED` | Assigned vehicle block_3602_schedBasedVehicle is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:18` | `80.36%` | `0.0%` | 1064 | 602 | `+0.0s` |
| `2026-12-05 06:30:18` | `77.51%` | `0.0%` | 1107 | 649 | `+0.0s` |
| `2026-12-05 06:00:17` | `75.81%` | `0.0%` | 1166 | 677 | `+0.0s` |
| `2026-12-05 05:30:17` | `73.06%` | `0.0%` | 1210 | 671 | `+0.0s` |
| `2026-12-05 05:00:18` | `69.32%` | `0.0%` | 1157 | 685 | `+0.0s` |
| `2026-12-05 04:30:17` | `65.65%` | `0.0%` | 1179 | 683 | `+0.0s` |
| `2026-12-05 04:00:18` | `63.2%` | `0.0%` | 1212 | 705 | `+0.0s` |
| `2026-12-05 03:30:18` | `61.15%` | `0.0%` | 1256 | 753 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:18.113000+00:00`.*
