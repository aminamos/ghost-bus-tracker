# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Kelowna Regional Transit System)** in **Kelowna, BC** (Central Okanagan, British Columbia).
> **Transit System:** BC Transit | **Location:** Kelowna, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:52.634000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`55.56%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`91.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `27` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `13` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `15` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+53.7s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+22.5s` (`+0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 40.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 3.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 15 | 55.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10-KEL** | 6 | 2 | 4 | **`66.67%`** | `100.0%` | `+0.2 min` |
| **Route 97-KEL** | 10 | 4 | 6 | **`60.0%`** | `75.0%` | `+1.7 min` |
| **Route 8-KEL** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.3 min` |
| **Route 11-KEL** | 4 | 2 | 2 | **`50.0%`** | `100.0%` | `+0.4 min` |
| **Route 23-KEL** | 2 | 1 | 1 | **`50.0%`** | `100.0%` | `+2.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 23-KEL** | `+2.2 min (+132.0s)` | `+2.2 min (+132s)` | 1 | `100.0%` |
| **Route 97-KEL** | `+1.7 min (+100.5s)` | `+6.1 min (+368s)` | 4 | `75.0%` |
| **Route 11-KEL** | `+0.4 min (+26.5s)` | `+0.6 min (+33s)` | 2 | `100.0%` |
| **Route 8-KEL** | `+0.3 min (+16.0s)` | `+0.3 min (+20s)` | 2 | `100.0%` |
| **Route 10-KEL** | `+0.2 min (+12.5s)` | `+0.4 min (+25s)` | 2 | `100.0%` |
| **Route 1-KEL** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 97-KEL** | ~25.0m | ~25.0m | **`+0.0 min`** | `85.8 / 100` |
| **Route 97-KEL** | ~25.0m | ~25.0m | **`+0.0 min`** | `99.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2904594:16742266:16746727` | Route 23-KEL | `24:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905659:16742871:16746877` | Route 10-KEL | `25:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905756:16742475:16746598#131329326` | Route 11-KEL | `24:00:00` | `NEW` | No vehicle assigned and no active GPS broadcast |
| `2905756:16742475:16746598#131329326` | Route 11-KEL | `24:00:00` | `ADDED` | No vehicle assigned and no active GPS broadcast |
| `2905587:16742219:16746707` | Route 8-KEL | `24:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905716:16745280:16746877` | Route 10-KEL | `24:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905446:16744618:16746778` | Route 97-KEL | `24:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905433:16744056:16746791` | Route 97-KEL | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905445:16746124:16746791` | Route 97-KEL | `24:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905447:16744591:16746765` | Route 97-KEL | `25:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905660:16743832:16746651` | Route 10-KEL | `25:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905658:16744058:16746651` | Route 10-KEL | `24:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905431:16746502:16746765` | Route 97-KEL | `24:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905432:16743071:16746588` | Route 97-KEL | `24:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2905586:16744119:16746627` | Route 8-KEL | `24:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:52` | `55.56%` | `91.67%` | 27 | 13 | `+53.7s` |
| `2026-12-23 06:32:06` | `65.12%` | `86.67%` | 43 | 17 | `+86.3s` |
| `2026-12-23 06:00:44` | `64.81%` | `89.47%` | 54 | 19 | `+44.8s` |
| `2026-12-23 05:30:37` | `71.43%` | `88.89%` | 63 | 21 | `+62.7s` |
| `2026-12-23 05:01:53` | `72.73%` | `80.95%` | 77 | 25 | `+60.3s` |
| `2026-12-23 04:30:41` | `73.33%` | `100.0%` | 90 | 25 | `+57.0s` |
| `2026-12-23 04:01:42` | `72.53%` | `92.0%` | 91 | 27 | `+64.0s` |
| `2026-12-23 03:30:39` | `74.26%` | `84.62%` | 101 | 27 | `+54.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:52.634000+00:00`.*
