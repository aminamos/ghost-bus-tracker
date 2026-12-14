# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Pittsburgh Regional Transit** in **Pittsburgh, PA** (Pittsburgh Metropolitan Area, Pennsylvania).
> **Transit System:** PRT | **Location:** Pittsburgh, PA | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-14T04:00:18.087000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`2.44%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`N/A`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `82` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `144` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `N/A` (`N/A`) | Average delay across all active tracked runs |
| **Median Delay** | `N/A` (`N/A`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 2.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 16** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `N/A` |
| **Route 83** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 17** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 71C** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 86** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 69** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 12** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route Y46** | 2 | 1 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 61B** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route G2** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *No routes reported delay data in current snapshot* | - | - | - | - |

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
| `735010` | Route 83 | `N/A` | `SCHEDULED` | Assigned vehicle 6725 is broadcasting off-schedule with no vehicle covering 735010 |
| `13501010` | Route 16 | `N/A` | `SCHEDULED` | Assigned vehicle 6305 is missing from active GPS transponder fleet |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 04:00:18` | `2.44%` | `N/A` | 82 | 144 | `N/A` |
| `2026-12-14 03:00:19` | `2.94%` | `N/A` | 102 | 160 | `N/A` |
| `2026-12-14 02:30:20` | `2.68%` | `N/A` | 112 | 151 | `N/A` |
| `2026-12-14 01:30:17` | `4.96%` | `N/A` | 121 | 165 | `N/A` |
| `2026-12-14 00:00:17` | `3.85%` | `N/A` | 130 | 196 | `N/A` |
| `2026-12-13 23:30:17` | `2.08%` | `N/A` | 144 | 202 | `N/A` |
| `2026-12-13 22:00:19` | `3.01%` | `N/A` | 168 | 204 | `N/A` |
| `2026-12-13 21:30:18` | `3.57%` | `N/A` | 168 | 209 | `N/A` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T04:00:18.087000+00:00`.*
