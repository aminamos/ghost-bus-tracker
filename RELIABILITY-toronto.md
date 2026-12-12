# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:19.290000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`25.73%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `688` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `1026` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `177` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 177 | 25.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 185** | 3 | 1 | 3 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 365** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 105** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 31** | 131 | 1 | 130 | **`99.24%`** | `0.0%` | `+0.0s` |
| **Route 106** | 3 | 2 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 12** | 3 | 3 | 2 | **`66.67%`** | `0.0%` | `+0.0s` |
| **Route 13** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 70** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 65** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |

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
| `72074070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2069070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `38262070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `97997070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `49253070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `43957070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `16866070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `21862070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `96303070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `73274070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `21552070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `58635070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `12412070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `24796070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `21908070` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 07:00:19` | `25.73%` | `0.0%` | 688 | 1026 | `+0.0s` |
| `2026-12-12 06:30:17` | `22.14%` | `0.0%` | 899 | 1102 | `+0.0s` |
| `2026-12-12 06:00:18` | `19.03%` | `0.0%` | 1135 | 1134 | `+0.0s` |
| `2026-12-12 05:30:18` | `17.22%` | `0.0%` | 1272 | 1130 | `+0.0s` |
| `2026-12-12 05:00:17` | `17.87%` | `0.0%` | 1315 | 1180 | `+0.0s` |
| `2026-12-12 04:30:17` | `6.93%` | `0.0%` | 1198 | 1198 | `+0.0s` |
| `2026-12-12 04:00:17` | `7.18%` | `0.0%` | 1211 | 1360 | `+0.0s` |
| `2026-12-12 03:30:17` | `6.43%` | `0.0%` | 1306 | 1442 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:19.290000+00:00`.*
