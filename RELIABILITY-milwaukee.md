# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-08T06:00:18.550000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`8.16%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `98` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `86` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `8` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 8 | 8.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 60** | 2 | 5 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 6 | 5 | 2 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 12** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route CN1** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route BLU** | 4 | 3 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 35** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route 19** | 6 | 5 | 1 | **`16.67%`** | `0.0%` | `+0.0s` |
| **Route 57** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 80** | 5 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 76** | 5 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `37923550` | Route 60 | `N/A` | `SCHEDULED` | Assigned vehicle 6216 is broadcasting off-schedule with no vehicle covering 37923550 |
| `37930592` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 6203 is broadcasting off-schedule with no vehicle covering 37930592 |
| `37923509` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6511 is broadcasting off-schedule with no vehicle covering 37923509 |
| `37920087` | Route CN1 | `N/A` | `SCHEDULED` | Assigned vehicle 6249 is broadcasting off-schedule with no vehicle covering 37920087 |
| `37919919` | Route BLU | `N/A` | `SCHEDULED` | Assigned vehicle 6212 is broadcasting off-schedule with no vehicle covering 37919919 |
| `37920502` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 6308 is broadcasting off-schedule with no vehicle covering 37920502 |
| `37921792` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 6326 is broadcasting off-schedule with no vehicle covering 37921792 |
| `37921812` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 5608 is broadcasting off-schedule with no vehicle covering 37921812 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 06:00:18` | `8.16%` | `0.0%` | 98 | 86 | `+0.0s` |
| `2026-12-08 04:00:17` | `9.16%` | `52.0%` | 131 | 112 | `+155.3s` |
| `2026-12-08 03:00:20` | `12.24%` | `77.78%` | 147 | 131 | `+123.8s` |
| `2026-12-08 02:00:17` | `12.35%` | `0.0%` | 170 | 149 | `+0.0s` |
| `2026-12-08 01:30:17` | `14.37%` | `0.0%` | 174 | 152 | `+0.0s` |
| `2026-12-08 00:00:18` | `9.35%` | `0.0%` | 214 | 192 | `+0.0s` |
| `2026-12-07 23:00:17` | `8.4%` | `0.0%` | 262 | 211 | `+0.0s` |
| `2026-12-07 22:00:18` | `5.24%` | `0.0%` | 267 | 223 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T06:00:18.550000+00:00`.*
