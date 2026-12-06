# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.847000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`92.31%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `104` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `9` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `96` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+70.0s` (`+1.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+70.0s` (`+1.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 1.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 96 | 92.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5783** | 60 | 1 | 59 | **`98.33%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 37 | 1 | 36 | **`97.3%`** | `100.0%` | `+1.2 min` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 5782** | `+1.2 min (+70.0s)` | `+1.2 min (+70s)` | 1 | `100.0%` |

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
| `2197823` | Route 5807 | `24:46:00` | `SCHEDULED` | Assigned vehicle 11514 is missing from active GPS transponder fleet |
| `2190830` | Route 5783 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190821` | Route 5783 | `19:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190833` | Route 5783 | `22:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190773` | Route 5783 | `09:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190788` | Route 5783 | `12:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190803` | Route 5783 | `15:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190772` | Route 5783 | `09:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190790` | Route 5783 | `13:16:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190808` | Route 5783 | `16:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190823` | Route 5783 | `20:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190835` | Route 5783 | `23:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190757` | Route 5783 | `06:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190782` | Route 5783 | `11:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190806` | Route 5783 | `16:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `92.31%` | `100.0%` | 104 | 9 | `+70.0s` |
| `2026-12-06 06:30:18` | `72.18%` | `100.0%` | 133 | 38 | `+159.5s` |
| `2026-12-06 06:00:18` | `57.83%` | `75.0%` | 166 | 71 | `+142.8s` |
| `2026-12-06 05:30:17` | `54.44%` | `87.5%` | 180 | 83 | `+143.4s` |
| `2026-12-06 05:00:18` | `4.35%` | `83.33%` | 92 | 89 | `+288.8s` |
| `2026-12-06 04:30:17` | `6.93%` | `20.0%` | 101 | 95 | `+483.6s` |
| `2026-12-06 04:00:18` | `8.65%` | `83.33%` | 104 | 95 | `+239.7s` |
| `2026-12-06 03:30:18` | `11.32%` | `100.0%` | 106 | 96 | `+120.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.847000+00:00`.*
