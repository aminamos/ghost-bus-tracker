# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Toronto Transit Commission** in **Toronto, ON** (Greater Toronto Area, Ontario).
> **Transit System:** TTC | **Location:** Toronto, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.434000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`26.73%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `707` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `1078` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `189` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 189 | 26.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 365** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 105** | 2 | 1 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 31** | 143 | 1 | 142 | **`99.3%`** | `0.0%` | `+0.0s` |
| **Route 106** | 4 | 2 | 2 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 13** | 2 | 2 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 339** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 65** | 2 | 3 | 1 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route 353** | 5 | 3 | 2 | **`40.0%`** | `0.0%` | `+0.0s` |
| **Route 84** | 6 | 5 | 2 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 60** | 6 | 6 | 2 | **`33.33%`** | `0.0%` | `+0.0s` |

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
| `41136020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `39360020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `74796020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `41639020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `8020020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `7210020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `95862020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `54662020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `83431020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `23839020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `86690020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `44300020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `27184020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `21648020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `85155020` | Route 31 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `26.73%` | `0.0%` | 707 | 1078 | `+0.0s` |
| `2026-12-09 06:30:18` | `22.89%` | `0.0%` | 922 | 1147 | `+0.0s` |
| `2026-12-09 06:00:17` | `21.49%` | `0.0%` | 1140 | 1158 | `+0.0s` |
| `2026-12-09 05:30:18` | `18.7%` | `0.0%` | 1278 | 1159 | `+0.0s` |
| `2026-12-09 05:00:17` | `18.93%` | `0.0%` | 1310 | 1190 | `+0.0s` |
| `2026-12-09 04:30:18` | `7.61%` | `0.0%` | 1183 | 1255 | `+0.0s` |
| `2026-12-09 04:00:18` | `7.69%` | `0.0%` | 1222 | 1388 | `+0.0s` |
| `2026-12-09 03:30:18` | `7.4%` | `0.0%` | 1310 | 1484 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.434000+00:00`.*
