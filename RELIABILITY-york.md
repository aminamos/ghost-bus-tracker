# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-02T07:00:17.844000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`12.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `25` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `16` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+48.5s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 22 | 88.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 12.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 20** | 7 | 4 | 3 | **`42.86%`** | `100.0%` | `+1.0 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.0 min` |
| **Route 77** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 9899** | 5 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+3.2 min (+195.0s)` | `+3.2 min (+195s)` | 1 | `100.0%` |
| **Route 9899** | `+1.4 min (+86.6s)` | `+4.6 min (+275s)` | 4 | `100.0%` |
| **Route 20** | `+1.0 min (+59.8s)` | `+4.0 min (+242s)` | 4 | `100.0%` |
| **Route 77** | `+0.5 min (+31.3s)` | `+2.0 min (+123s)` | 4 | `100.0%` |
| **Route 107** | `+0.0 min (+2.0s)` | `+0.3 min (+17s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20** | ~11.0m | ~11.0m | **`+0.0 min`** | `84.1 / 100` |
| **Route 9899** | ~17.5m | ~17.5m | **`+0.0 min`** | `90.1 / 100` |
| **Route 77** | ~10.0m | ~10.0m | **`+0.0 min`** | `92.2 / 100` |
| **Route 107** | ~6.0m | ~6.0m | **`+0.0 min`** | `98.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2024940` | Route 20 | `02:47:00` | `SCHEDULED` | Assigned vehicle C2004 is broadcasting off-schedule with no vehicle covering 2024940 |
| `2025027` | Route 20 | `02:04:00` | `SCHEDULED` | Assigned vehicle C2004 is broadcasting off-schedule with no vehicle covering 2025027 |
| `2024938` | Route 20 | `02:03:00` | `SCHEDULED` | Assigned vehicle C2020 is broadcasting off-schedule with no vehicle covering 2024938 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-02 07:00:17` | `12.0%` | `100.0%` | 25 | 16 | `+48.5s` |
| `2026-12-02 06:30:18` | `0.0%` | `100.0%` | 34 | 20 | `+57.8s` |
| `2026-12-02 06:00:19` | `2.22%` | `95.45%` | 45 | 29 | `+69.7s` |
| `2026-12-02 05:30:21` | `5.88%` | `87.5%` | 68 | 46 | `+53.5s` |
| `2026-12-02 05:00:18` | `8.33%` | `85.23%` | 96 | 62 | `+51.6s` |
| `2026-12-02 04:30:18` | `5.56%` | `85.71%` | 126 | 77 | `+71.3s` |
| `2026-12-02 03:30:17` | `7.3%` | `85.45%` | 178 | 97 | `+69.0s` |
| `2026-12-02 03:00:20` | `5.88%` | `91.67%` | 204 | 114 | `+57.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.844000+00:00`.*
