# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:20.005000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`88.1%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `420` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `50` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `370` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+56.5s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+76.5s` (`+1.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 4 | 1.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 370 | 88.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 103** | 46 | 0 | 46 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 101** | 41 | 0 | 41 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 8** | 23 | 0 | 23 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2** | 80 | 2 | 78 | **`97.5%`** | `100.0%` | `+2.0 min` |
| **Route 17** | 64 | 2 | 62 | **`96.88%`** | `100.0%` | `+0.8 min` |
| **Route 23** | 53 | 2 | 51 | **`96.23%`** | `100.0%` | `+1.7 min` |
| **Route 1** | 72 | 3 | 69 | **`95.83%`** | `100.0%` | `-45.0s` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 26** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 2** | `+2.0 min (+118.0s)` | `+2.0 min (+118s)` | 2 | `100.0%` |
| **Route 23** | `+1.7 min (+104.0s)` | `+1.7 min (+104s)` | 2 | `100.0%` |
| **Route 17** | `+0.8 min (+49.0s)` | `+0.8 min (+49s)` | 2 | `100.0%` |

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
| `30735843` | Route 8 | `14:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735841` | Route 8 | `12:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735837` | Route 8 | `09:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735835` | Route 8 | `08:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735839` | Route 8 | `11:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735834` | Route 8 | `07:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735855` | Route 8 | `24:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735844` | Route 8 | `15:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735845` | Route 8 | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735833` | Route 8 | `06:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735848` | Route 8 | `18:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735846` | Route 8 | `17:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735847` | Route 8 | `17:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735854` | Route 8 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735850` | Route 8 | `20:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:20` | `88.1%` | `100.0%` | 420 | 50 | `+56.5s` |
| `2026-12-05 06:30:20` | `82.16%` | `42.86%` | 454 | 80 | `-47.7s` |
| `2026-12-05 06:00:18` | `80.21%` | `90.91%` | 470 | 91 | `-5.2s` |
| `2026-12-05 05:30:18` | `13.27%` | `87.5%` | 113 | 98 | `+34.9s` |
| `2026-12-05 05:00:29` | `13.97%` | `81.82%` | 136 | 115 | `+70.5s` |
| `2026-12-05 04:30:17` | `17.76%` | `83.33%` | 152 | 125 | `+29.2s` |
| `2026-12-05 04:00:20` | `20.59%` | `60.0%` | 170 | 134 | `+15.4s` |
| `2026-12-05 03:30:18` | `22.51%` | `73.33%` | 191 | 147 | `+66.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:20.005000+00:00`.*
