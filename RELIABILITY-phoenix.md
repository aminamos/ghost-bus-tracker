# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-01T07:00:18.555000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`65.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `60` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `346` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+182.4s` (`+3.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+51.0s` (`+0.8 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 65.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 12 | 20.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 10.0% |
| 🔴 **Severe Delay** | Over 15m late | 3 | 5.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `-38.4s` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-29.5s` |
| **Route 27** | 4 | 5 | 0 | **`0.0%`** | `50.0%` | `+14.4 min` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-34.0s` |
| **Route 51** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+23.3 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.4 min` |
| **Route 70** | 2 | 4 | 0 | **`0.0%`** | `0.0%` | `-113.5s` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 51** | `+23.3 min (+1399.5s)` | `+37.4 min (+2242s)` | 2 | `0.0%` |
| **Route 29** | `+16.7 min (+1003.0s)` | `+29.8 min (+1790s)` | 2 | `50.0%` |
| **Route 27** | `+14.4 min (+865.8s)` | `+42.0 min (+2520s)` | 5 | `50.0%` |
| **Route FBUZ** | `+10.3 min (+618.0s)` | `+10.3 min (+618s)` | 1 | `0.0%` |
| **Route 72** | `+7.5 min (+449.0s)` | `+13.9 min (+836s)` | 2 | `50.0%` |
| **Route 138** | `+6.2 min (+373.0s)` | `+6.2 min (+373s)` | 1 | `0.0%` |
| **Route 44** | `+4.7 min (+282.0s)` | `+4.7 min (+282s)` | 1 | `100.0%` |
| **Route 7** | `+2.0 min (+120.0s)` | `+6.0 min (+359s)` | 4 | `50.0%` |
| **Route B** | `+2.0 min (+120.0s)` | `+5.0 min (+300s)` | 6 | `100.0%` |
| **Route 50** | `+1.9 min (+111.0s)` | `+2.6 min (+158s)` | 2 | `100.0%` |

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
| `2026-12-01 07:00:18` | `0.0%` | `65.0%` | 60 | 346 | `+182.4s` |
| `2026-12-01 06:30:19` | `0.0%` | `69.28%` | 153 | 382 | `+213.0s` |
| `2026-12-01 06:00:20` | `3.76%` | `81.64%` | 266 | 405 | `+184.8s` |
| `2026-12-01 05:30:27` | `3.83%` | `81.4%` | 313 | 426 | `+166.0s` |
| `2026-12-01 05:00:18` | `2.47%` | `73.24%` | 365 | 480 | `+185.3s` |
| `2026-12-01 04:30:25` | `3.83%` | `77.6%` | 392 | 499 | `+168.8s` |
| `2026-12-01 04:00:27` | `3.57%` | `77.67%` | 420 | 562 | `+184.6s` |
| `2026-12-01 03:30:25` | `4.57%` | `77.83%` | 438 | 583 | `+186.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-01T07:00:18.555000+00:00`.*
