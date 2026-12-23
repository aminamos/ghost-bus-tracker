# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Metropolitan Transportation Authority** in **Austin, TX** (Austin–Round Rock Metropolitan Area, Texas).
> **Transit System:** CapMetro | **Location:** Austin, TX | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:20.136000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`42.86%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `1567` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `129` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-44.2s` (`-0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-67.0s` (`-1.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 9 | 0.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 0.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 0.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 19 | 1.2% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 1** | 76 | 1 | 0 | **`0.0%`** | `0.0%` | `-100.0s` |
| **Route 3** | 73 | 1 | 0 | **`0.0%`** | `0.0%` | `-154.0s` |
| **Route 7** | 130 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 800** | 98 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 485** | 9 | 2 | 0 | **`0.0%`** | `100.0%` | `-26.0s` |
| **Route 483** | 14 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.6 min` |
| **Route 484** | 9 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 481** | 16 | 2 | 0 | **`0.0%`** | `60.0%` | `-51.4s` |
| **Route 486** | 14 | 1 | 0 | **`0.0%`** | `0.0%` | `-163.2s` |
| **Route 20** | 145 | 0 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 483** | `+0.6 min (+35.9s)` | `+6.7 min (+403s)` | 2 | `50.0%` |
| **Route 485** | `-0.4 min (-26.0s)` | `+0.0 min (+2s)` | 2 | `100.0%` |
| **Route 481** | `-0.9 min (-51.4s)` | `+2.2 min (+131s)` | 2 | `60.0%` |
| **Route 1** | `-1.7 min (-100.0s)` | `-1.7 min (-100s)` | 1 | `0.0%` |
| **Route 3** | `-2.6 min (-154.0s)` | `-2.6 min (-154s)` | 1 | `0.0%` |
| **Route 486** | `-2.7 min (-163.2s)` | `-1.4 min (-86s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `88.1 / 100` |
| **Route 481** | ~25.0m | ~25.0m | **`+0.0 min`** | `91.0 / 100` |
| **Route 483** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.3 / 100` |
| **Route 486** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.7 / 100` |
| **Route 485** | ~35.0m | ~35.0m | **`+0.0 min`** | `98.7 / 100` |
| **Route 486** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:20` | `0.0%` | `42.86%` | 1567 | 129 | `-44.2s` |
| `2026-12-23 06:30:36` | `0.0%` | `47.37%` | 1578 | 157 | `-15.8s` |
| `2026-12-23 06:00:19` | `0.0%` | `50.0%` | 1600 | 199 | `-47.4s` |
| `2026-12-23 05:30:18` | `0.0%` | `55.13%` | 1623 | 220 | `-25.8s` |
| `2026-12-23 05:00:36` | `0.0%` | `59.8%` | 1656 | 223 | `-49.0s` |
| `2026-12-23 04:30:18` | `0.0%` | `63.64%` | 1757 | 233 | `-15.2s` |
| `2026-12-23 04:00:20` | `0.0%` | `68.12%` | 1794 | 238 | `+3.8s` |
| `2026-12-23 03:30:19` | `0.0%` | `69.89%` | 1829 | 247 | `+15.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:20.136000+00:00`.*
