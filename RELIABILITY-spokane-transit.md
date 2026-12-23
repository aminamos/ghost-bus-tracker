# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Spokane Transit Authority** in **Spokane, WA** (Spokane Metropolitan Area, Washington).
> **Transit System:** STA | **Location:** Spokane, WA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:47.160000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `68` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `45` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-18.0s` (`-0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-16.0s` (`-0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 3 | 4.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 3 | 4.4% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 23** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 94** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 9** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `-46.0s` |
| **Route 98** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 6** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 21** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 4** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 68** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 61** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 97** | `+0.1 min (+8.0s)` | `+0.1 min (+8s)` | 3 | `100.0%` |
| **Route 95** | `-0.3 min (-16.0s)` | `-0.3 min (-16s)` | 1 | `100.0%` |
| **Route 9** | `-0.8 min (-46.0s)` | `-0.8 min (-46s)` | 3 | `100.0%` |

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
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:47` | `0.0%` | `100.0%` | 68 | 45 | `-18.0s` |
| `2026-12-23 06:31:36` | `0.0%` | `100.0%` | 91 | 53 | `-5.2s` |
| `2026-12-23 06:00:37` | `1.87%` | `77.78%` | 113 | 58 | `+4709.9s` |
| `2026-12-23 05:30:35` | `4.27%` | `66.67%` | 122 | 60 | `+4231.1s` |
| `2026-12-23 05:01:21` | `5.17%` | `72.73%` | 125 | 60 | `+3242.7s` |
| `2026-12-23 04:30:37` | `6.61%` | `83.33%` | 131 | 60 | `+2645.7s` |
| `2026-12-23 04:01:06` | `6.67%` | `80.0%` | 134 | 60 | `+1899.7s` |
| `2026-12-23 03:30:36` | `8.13%` | `83.33%` | 136 | 62 | `+1408.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:47.160000+00:00`.*
