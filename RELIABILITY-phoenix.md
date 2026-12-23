# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-23T07:00:20.276000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`69.57%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `46` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `335` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+153.2s` (`+2.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+8.5s` (`+0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 32 | 69.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 8 | 17.4% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 10.9% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 2.2% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |
| **Route 7** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+0.2 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 70** | 2 | 3 | 0 | **`0.0%`** | `50.0%` | `-39.0s` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `+27.9 min` |
| **Route 154** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+4.5 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+3.2 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 27** | `+27.9 min (+1676.0s)` | `+60.9 min (+3656s)` | 3 | `0.0%` |
| **Route 8** | `+10.0 min (+602.0s)` | `+10.0 min (+602s)` | 1 | `0.0%` |
| **Route 154** | `+4.5 min (+273.0s)` | `+13.7 min (+822s)` | 2 | `0.0%` |
| **Route 3** | `+3.2 min (+192.0s)` | `+7.0 min (+418s)` | 3 | `66.67%` |
| **Route 32** | `+2.5 min (+150.0s)` | `+2.5 min (+150s)` | 1 | `100.0%` |
| **Route 51** | `+1.7 min (+102.0s)` | `+1.7 min (+102s)` | 1 | `100.0%` |
| **Route 35** | `+1.6 min (+97.0s)` | `+3.8 min (+229s)` | 4 | `100.0%` |
| **Route 138** | `+1.6 min (+95.0s)` | `+1.6 min (+95s)` | 2 | `100.0%` |
| **Route 50** | `+0.9 min (+56.5s)` | `+1.9 min (+113s)` | 2 | `100.0%` |
| **Route 0** | `+0.9 min (+56.0s)` | `+0.9 min (+56s)` | 1 | `100.0%` |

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
| `2026-12-23 07:00:20` | `0.0%` | `69.57%` | 46 | 335 | `+153.2s` |
| `2026-12-23 06:30:36` | `0.0%` | `79.33%` | 150 | 379 | `+89.3s` |
| `2026-12-23 06:00:20` | `3.47%` | `83.6%` | 259 | 408 | `+92.2s` |
| `2026-12-23 05:30:19` | `4.1%` | `80.59%` | 317 | 437 | `+121.9s` |
| `2026-12-23 05:00:36` | `5.82%` | `81.76%` | 361 | 476 | `+139.1s` |
| `2026-12-23 04:30:19` | `3.79%` | `82.68%` | 396 | 492 | `+167.0s` |
| `2026-12-23 04:00:20` | `4.22%` | `83.13%` | 427 | 550 | `+119.3s` |
| `2026-12-23 03:30:19` | `4.58%` | `84.65%` | 437 | 597 | `+110.2s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:20.276000+00:00`.*
