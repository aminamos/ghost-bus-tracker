# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Spokane Transit Authority** in **Spokane, WA** (Spokane Metropolitan Area, Washington).
> **Transit System:** STA | **Location:** Spokane, WA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-25T07:00:41.686000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `68` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `44` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+102.3s` (`+1.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+10.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 2.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.5% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 3 | 4.4% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 28** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 23** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 34** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 61** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 33** | 4 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 9** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+5.0 min` |
| **Route 98** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 32** | 4 | 4 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 97** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9** | `+5.0 min (+301.0s)` | `+5.0 min (+301s)` | 3 | `0.0%` |
| **Route 97** | `+0.2 min (+10.0s)` | `+0.2 min (+10s)` | 3 | `100.0%` |
| **Route 95** | `-0.1 min (-4.0s)` | `-0.1 min (-4s)` | 1 | `100.0%` |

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
| `2026-12-25 07:00:41` | `0.0%` | `66.67%` | 68 | 44 | `+102.3s` |
| `2026-12-25 06:00:35` | `1.96%` | `100.0%` | 107 | 55 | `+23.5s` |
| `2026-12-25 05:30:38` | `5.13%` | `87.5%` | 123 | 61 | `+5.5s` |
| `2026-12-25 05:01:06` | `6.09%` | `100.0%` | 124 | 59 | `+57.8s` |
| `2026-12-25 04:30:35` | `9.84%` | `90.91%` | 131 | 59 | `+84.9s` |
| `2026-12-25 04:00:35` | `7.56%` | `93.33%` | 134 | 59 | `+61.5s` |
| `2026-12-25 03:30:36` | `8.13%` | `86.96%` | 139 | 62 | `+62.2s` |
| `2026-12-25 03:00:36` | `7.46%` | `86.0%` | 155 | 71 | `+163.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:41.686000+00:00`.*
