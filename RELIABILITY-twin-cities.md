# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-09T07:00:17.419000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`59.68%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `62` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `62` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-23.6s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-7.5s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 37 | 59.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 20 | 32.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 8.1% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.3 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-47.0s` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-210.0s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-241.0s` |
| **Route 18** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.3 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-357.5s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `+0.4 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `-115.0s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-344.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 921** | `+7.3 min (+438.0s)` | `+9.1 min (+544s)` | 2 | `0.0%` |
| **Route 923** | `+3.8 min (+228.7s)` | `+7.8 min (+466s)` | 2 | `66.67%` |
| **Route 63** | `+2.2 min (+134.5s)` | `+6.4 min (+383s)` | 2 | `0.0%` |
| **Route 925** | `+1.6 min (+93.0s)` | `+3.5 min (+211s)` | 2 | `100.0%` |
| **Route 922** | `+1.1 min (+63.2s)` | `+4.5 min (+268s)` | 4 | `100.0%` |
| **Route 64** | `+0.8 min (+49.0s)` | `+1.7 min (+104s)` | 1 | `100.0%` |
| **Route 3** | `+0.4 min (+26.8s)` | `+5.2 min (+311s)` | 5 | `40.0%` |
| **Route 18** | `+0.4 min (+23.0s)` | `+1.5 min (+90s)` | 2 | `100.0%` |
| **Route 10** | `+0.3 min (+20.5s)` | `+2.8 min (+168s)` | 2 | `50.0%` |
| **Route 2** | `+0.3 min (+19.5s)` | `+2.9 min (+173s)` | 2 | `50.0%` |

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
| `2026-12-09 07:00:17` | `0.0%` | `59.68%` | 62 | 62 | `-23.6s` |
| `2026-12-09 06:30:18` | `0.0%` | `65.81%` | 117 | 118 | `+13.3s` |
| `2026-12-09 05:30:17` | `2.62%` | `65.92%` | 229 | 230 | `+14.6s` |
| `2026-12-09 05:00:17` | `2.16%` | `72.06%` | 278 | 281 | `+19.8s` |
| `2026-12-09 04:00:18` | `3.13%` | `65.58%` | 383 | 383 | `+45.2s` |
| `2026-12-09 03:30:18` | `4.01%` | `69.38%` | 424 | 419 | `+26.8s` |
| `2026-12-09 02:30:18` | `3.82%` | `68.63%` | 497 | 492 | `+45.2s` |
| `2026-12-09 02:00:18` | `3.58%` | `70.14%` | 530 | 523 | `+34.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.419000+00:00`.*
