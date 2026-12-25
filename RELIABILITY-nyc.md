# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metropolitan Transportation Authority** in **New York, NY** (New York Metropolitan Area).
> **Transit System:** MTA | **Location:** New York, NY | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:21.335000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`42.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`64.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `95` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `63` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `29` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+92.9s` (`+1.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+39.0s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 11 | 11.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 3 | 3.2% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 3.2% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 29 | 30.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 3** | 9 | 1 | 8 | **`88.89%`** | `0.0%` | `N/A` |
| **Route 1** | 7 | 4 | 3 | **`42.86%`** | `75.0%` | `+2.8 min` |
| **Route 2** | 19 | 12 | 7 | **`36.84%`** | `0.0%` | `-146.0s` |
| **Route 6** | 11 | 8 | 3 | **`30.0%`** | `50.0%` | `+3.1 min` |
| **Route 4** | 13 | 10 | 3 | **`23.08%`** | `83.33%` | `-12.5s` |
| **Route 7** | 26 | 23 | 1 | **`16.67%`** | `0.0%` | `N/A` |
| **Route 7X** | 5 | 5 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 6** | `+3.1 min (+186.7s)` | `+10.2 min (+612s)` | 8 | `50.0%` |
| **Route 1** | `+2.8 min (+170.2s)` | `+11.3 min (+681s)` | 4 | `75.0%` |
| **Route 4** | `-0.2 min (-12.5s)` | `+2.8 min (+170s)` | 10 | `83.33%` |
| **Route 2** | `-2.4 min (-146.0s)` | `-2.4 min (-146s)` | 12 | `0.0%` |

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
| `012600_1..S03R` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `014600_1..S03R` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `012000_1..N03R` | Route 1 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `005950_2..S08R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `153150_2..N04R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `011950_2..S08R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `012950_2..S08R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `013100_2..N04R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `157150_2..N04R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `015150_2..N08R` | Route 2 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `006500_3..N90R` | Route 3 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `008500_3..N90R` | Route 3 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `010300_3..S88R` | Route 3 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `010500_3..N90R` | Route 3 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `012500_3..N90R` | Route 3 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:21` | `42.65%` | `64.71%` | 95 | 63 | `+92.9s` |
| `2026-12-25 06:30:17` | `37.88%` | `100.0%` | 93 | 65 | `+24.0s` |
| `2026-12-25 06:00:17` | `29.58%` | `100.0%` | 98 | 74 | `+31.0s` |
| `2026-12-25 05:30:17` | `32.94%` | `N/A` | 111 | 81 | `N/A` |
| `2026-12-25 05:00:18` | `40.38%` | `N/A` | 130 | 86 | `N/A` |
| `2026-12-25 04:30:17` | `39.68%` | `N/A` | 152 | 100 | `N/A` |
| `2026-12-25 04:00:17` | `41.38%` | `N/A` | 171 | 109 | `N/A` |
| `2026-12-25 03:30:17` | `35.93%` | `N/A` | 193 | 131 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:21.335000+00:00`.*
