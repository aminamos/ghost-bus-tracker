# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Milwaukee County Transit System** in **Milwaukee, WI** (Milwaukee Metropolitan Area, Wisconsin).
> **Transit System:** MCTS | **Location:** Milwaukee, WI | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-03T06:30:18.503000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`9.38%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `64` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `72` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `6` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 6 | 9.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 35** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 66** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 12** | 3 | 3 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 19** | 4 | 5 | 1 | **`25.0%`** | `0.0%` | `+0.0s` |
| **Route RED** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route GRE** | 7 | 5 | 1 | **`14.29%`** | `0.0%` | `+0.0s` |
| **Route 63** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 56** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 21** | 6 | 4 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `37803606` | Route 35 | `N/A` | `SCHEDULED` | Assigned vehicle 5707 is broadcasting off-schedule with no vehicle covering 37803606 |
| `37805485` | Route GRE | `N/A` | `SCHEDULED` | Assigned vehicle 5604 is broadcasting off-schedule with no vehicle covering 37805485 |
| `37803061` | Route 19 | `N/A` | `SCHEDULED` | Assigned vehicle 6529 is broadcasting off-schedule with no vehicle covering 37803061 |
| `37803219` | Route RED | `N/A` | `SCHEDULED` | Assigned vehicle 6411 is broadcasting off-schedule with no vehicle covering 37803219 |
| `37803475` | Route 66 | `N/A` | `SCHEDULED` | Assigned vehicle 5716 is broadcasting off-schedule with no vehicle covering 37803475 |
| `37844311` | Route 12 | `N/A` | `SCHEDULED` | Assigned vehicle 6225 is broadcasting off-schedule with no vehicle covering 37844311 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-03 06:30:18` | `9.38%` | `0.0%` | 64 | 72 | `+0.0s` |
| `2026-12-03 06:00:17` | `9.78%` | `0.0%` | 92 | 88 | `+0.0s` |
| `2026-12-03 04:00:18` | `9.84%` | `0.0%` | 122 | 110 | `+0.0s` |
| `2026-12-03 02:30:17` | `9.27%` | `0.0%` | 151 | 133 | `+0.0s` |
| `2026-12-03 02:00:18` | `16.23%` | `0.0%` | 154 | 142 | `+0.0s` |
| `2026-12-03 01:00:18` | `9.41%` | `0.0%` | 170 | 156 | `+0.0s` |
| `2026-12-03 00:00:18` | `7.14%` | `41.67%` | 210 | 195 | `+288.8s` |
| `2026-12-02 23:00:19` | `5.12%` | `57.69%` | 254 | 214 | `+237.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-03T06:30:18.503000+00:00`.*
