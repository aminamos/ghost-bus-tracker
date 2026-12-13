# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **York Region Transit** in **York Region, ON** (Regional Municipality of York, Ontario).
> **Transit System:** YRT | **Location:** York Region, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-12T06:30:17.916000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`2.94%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`81.82%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `34` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `19` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+111.8s` (`+1.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 27 | 79.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 2.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 14.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 2.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9899** | 6 | 4 | 1 | **`16.67%`** | `60.0%` | `+4.8 min` |
| **Route 77** | 7 | 4 | 0 | **`0.0%`** | `85.71%` | `+1.3 min` |
| **Route 107** | 6 | 2 | 0 | **`0.0%`** | `83.33%` | `+0.0 min` |
| **Route 20** | 10 | 4 | 0 | **`0.0%`** | `90.0%` | `+1.4 min` |
| **Route 1** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+5.7 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+5.7 min (+344.0s)` | `+11.5 min (+688s)` | 2 | `50.0%` |
| **Route 9899** | `+4.8 min (+288.0s)` | `+12.5 min (+748s)` | 4 | `60.0%` |
| **Route 605** | `+4.0 min (+241.0s)` | `+4.0 min (+241s)` | 1 | `100.0%` |
| **Route 20** | `+1.4 min (+84.2s)` | `+8.2 min (+494s)` | 4 | `90.0%` |
| **Route 77** | `+1.3 min (+75.9s)` | `+6.1 min (+365s)` | 4 | `85.71%` |
| **Route 107** | `+0.0 min (+2.3s)` | `+1.3 min (+76s)` | 2 | `83.33%` |
| **Route 6** | `-0.3 min (-19.0s)` | `-0.3 min (-19s)` | 1 | `100.0%` |
| **Route 601** | `-0.8 min (-49.0s)` | `-0.8 min (-49s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20** | ~1.0m | ~1.0m | **`+0.1 min`** | `0.0 / 100` |
| **Route 9899** | ~3.0m | ~3.0m | **`+0.1 min`** | `0.0 / 100` |
| **Route 1** | ~55.0m | ~55.0m | **`+0.0 min`** | `89.6 / 100` |
| **Route 77** | ~16.5m | ~16.5m | **`+0.0 min`** | `87.0 / 100` |
| **Route 107** | ~2.0m | ~2.0m | **`+0.0 min`** | `66.7 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2022509` | Route 9899 | `01:23:00` | `SCHEDULED` | Assigned vehicle M2230 is broadcasting off-schedule with no vehicle covering 2022509 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-13 06:01:14` | `7.14%` | `92.31%` | 42 | 26 | `+84.7s` |
| `2026-12-13 05:30:42` | `5.0%` | `84.21%` | 60 | 41 | `+63.7s` |
| `2026-12-13 05:00:18` | `3.8%` | `81.58%` | 79 | 54 | `+58.1s` |
| `2026-12-13 04:30:19` | `7.48%` | `86.87%` | 107 | 59 | `+70.2s` |
| `2026-12-13 04:00:22` | `4.58%` | `90.4%` | 131 | 76 | `+50.9s` |
| `2026-12-13 03:30:23` | `3.87%` | `89.93%` | 155 | 88 | `+57.0s` |
| `2026-12-13 03:00:23` | `7.49%` | `88.44%` | 187 | 97 | `+76.9s` |
| `2026-12-13 02:30:22` | `6.47%` | `89.36%` | 201 | 104 | `+49.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T06:30:17.916000+00:00`.*
