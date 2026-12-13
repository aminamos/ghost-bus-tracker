# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T06:30:17.928000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`82.16%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`42.86%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `454` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `80` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `373` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-14.3s` (`-0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-71.0s` (`-1.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 3 | 0.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 0.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 373 | 82.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 101** | 41 | 0 | 41 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 8** | 23 | 0 | 23 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 2** | 81 | 2 | 79 | **`97.53%`** | `0.0%` | `-113.0s` |
| **Route 17** | 65 | 2 | 63 | **`96.92%`** | `100.0%` | `+3.7 min` |
| **Route 23** | 54 | 2 | 52 | **`96.3%`** | `0.0%` | `-71.0s` |
| **Route 103** | 48 | 2 | 46 | **`95.83%`** | `100.0%` | `+4.7 min` |
| **Route 1** | 77 | 7 | 69 | **`89.61%`** | `33.33%` | `-141.0s` |
| **Route 110** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 103** | `+4.7 min (+284.0s)` | `+4.7 min (+284s)` | 2 | `100.0%` |
| **Route 17** | `+3.7 min (+223.0s)` | `+3.7 min (+223s)` | 2 | `100.0%` |
| **Route 23** | `-1.2 min (-71.0s)` | `-1.2 min (-71s)` | 2 | `0.0%` |
| **Route 2** | `-1.9 min (-113.0s)` | `-1.9 min (-113s)` | 2 | `0.0%` |
| **Route 1** | `-2.4 min (-141.0s)` | `-0.4 min (-23s)` | 7 | `33.33%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | ~20.0m | ~20.0m | **`+0.0 min`** | `92.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `30735852` | Route 8 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735854` | Route 8 | `23:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735844` | Route 8 | `15:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735846` | Route 8 | `17:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735848` | Route 8 | `18:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735850` | Route 8 | `20:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735834` | Route 8 | `07:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735836` | Route 8 | `08:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735838` | Route 8 | `10:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735840` | Route 8 | `12:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735842` | Route 8 | `13:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735835` | Route 8 | `08:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735837` | Route 8 | `09:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735839` | Route 8 | `11:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `30735841` | Route 8 | `12:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-13 05:30:39` | `15.91%` | `70.0%` | 88 | 72 | `+6.0s` |
| `2026-12-13 05:00:18` | `18.35%` | `66.67%` | 109 | 88 | `+59.8s` |
| `2026-12-13 04:30:18` | `21.14%` | `42.86%` | 123 | 97 | `+15.4s` |
| `2026-12-13 01:30:18` | `30.36%` | `36.67%` | 224 | 153 | `-6.1s` |
| `2026-12-13 01:00:17` | `32.5%` | `38.46%` | 240 | 159 | `-97.0s` |
| `2026-12-13 00:30:27` | `33.72%` | `38.73%` | 261 | 171 | `-75.5s` |
| `2026-12-12 23:00:33` | `38.31%` | `0.0%` | 308 | 189 | `+0.0s` |
| `2026-12-12 22:30:17` | `40.63%` | `0.0%` | 315 | 186 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:17.928000+00:00`.*
