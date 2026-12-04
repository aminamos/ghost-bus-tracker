# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Pittsburgh Regional Transit** in **Pittsburgh, PA** (Pittsburgh Metropolitan Area, Pennsylvania).
> **Transit System:** PRT | **Location:** Pittsburgh, PA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-04T06:00:17.552000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`4.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `43` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `202` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 4.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 71A** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 61C** | 4 | 4 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route 61A** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 61D** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 71C** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 61B** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 71D** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 54** | 3 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 64** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 71B** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `11707020` | Route 71A | `N/A` | `SCHEDULED` | Assigned vehicle 6145 is broadcasting off-schedule with no vehicle covering 11707020 |
| `9648020` | Route 61C | `N/A` | `SCHEDULED` | Assigned vehicle 3518 is broadcasting off-schedule with no vehicle covering 9648020 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-04 06:00:17` | `4.65%` | `0.0%` | 43 | 202 | `+0.0s` |
| `2026-12-04 05:00:17` | `3.09%` | `0.0%` | 97 | 168 | `+0.0s` |
| `2026-12-04 04:30:17` | `6.35%` | `0.0%` | 126 | 160 | `+0.0s` |
| `2026-12-04 04:00:17` | `4.9%` | `0.0%` | 143 | 188 | `+0.0s` |
| `2026-12-04 03:00:17` | `1.16%` | `0.0%` | 173 | 232 | `+0.0s` |
| `2026-12-04 01:00:17` | `3.24%` | `0.0%` | 216 | 278 | `+0.0s` |
| `2026-12-04 00:30:17` | `3.52%` | `0.0%` | 227 | 308 | `+0.0s` |
| `2026-12-04 00:00:18` | `2.02%` | `0.0%` | 248 | 347 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T06:00:17.552000+00:00`.*
