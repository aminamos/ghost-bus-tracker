# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **MiWay** in **Mississauga, ON** (City of Mississauga, Ontario).
> **Transit System:** MiWay | **Location:** Mississauga, ON | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:40.950000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`2.04%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `182` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `48` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+5.5s` (`+0.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+5.5s` (`+0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 1.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 0.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 23** | 41 | 2 | 1 | **`33.33%`** | `100.0%` | `+0.4 min` |
| **Route 13** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 31** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 26** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 9** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 42** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 51** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 23** | `+0.4 min (+24.0s)` | `+0.4 min (+24s)` | 2 | `100.0%` |
| **Route 17** | `-0.2 min (-13.0s)` | `-0.2 min (-13s)` | 2 | `100.0%` |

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
| `30847747` | Route 23 | `26:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:40` | `2.04%` | `100.0%` | 182 | 48 | `+5.5s` |
| `2026-12-25 06:30:34` | `3.7%` | `33.33%` | 214 | 78 | `-119.7s` |
| `2026-12-25 06:00:34` | `4.08%` | `83.33%` | 231 | 92 | `+6.0s` |
| `2026-12-25 05:30:37` | `7.27%` | `75.0%` | 110 | 101 | `+4.8s` |
| `2026-12-25 04:30:34` | `7.35%` | `57.14%` | 139 | 126 | `-41.4s` |
| `2026-12-25 04:00:34` | `6.76%` | `66.67%` | 154 | 138 | `-55.8s` |
| `2026-12-25 03:30:35` | `5.62%` | `76.92%` | 169 | 150 | `-47.3s` |
| `2026-12-25 03:00:35` | `5.75%` | `73.33%` | 185 | 164 | `-47.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:40.950000+00:00`.*
