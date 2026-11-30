# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-30T07:00:25.010000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.79%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `57` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `250` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+67.0s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+62.5s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 43 | 75.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 17.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 5.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 1.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 3 | 0 | **`0.0%`** | `66.67%` | `-4.0s` |
| **Route 70** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+2.4 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+8.6 min` |
| **Route 29** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.2 min` |
| **Route 90** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-41.0s` |
| **Route 27** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+1.6 min` |
| **Route 7** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+3.2 min` |
| **Route 35** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17** | `+8.6 min (+514.0s)` | `+12.2 min (+731s)` | 2 | `50.0%` |
| **Route 43** | `+5.9 min (+352.0s)` | `+5.9 min (+352s)` | 1 | `0.0%` |
| **Route 7** | `+3.2 min (+190.3s)` | `+8.1 min (+483s)` | 3 | `66.67%` |
| **Route 41** | `+3.1 min (+184.7s)` | `+4.2 min (+250s)` | 3 | `100.0%` |
| **Route 35** | `+2.5 min (+152.7s)` | `+3.4 min (+202s)` | 3 | `100.0%` |
| **Route 3** | `+2.5 min (+151.0s)` | `+2.5 min (+151s)` | 1 | `100.0%` |
| **Route 138** | `+2.5 min (+149.0s)` | `+2.5 min (+149s)` | 1 | `100.0%` |
| **Route 70** | `+2.4 min (+146.0s)` | `+4.6 min (+275s)` | 3 | `66.67%` |
| **Route 77** | `+2.4 min (+146.0s)` | `+2.4 min (+146s)` | 1 | `100.0%` |
| **Route 16** | `+2.2 min (+130.0s)` | `+2.9 min (+173s)` | 2 | `100.0%` |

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
| `2026-11-30 07:00:25` | `0.0%` | `76.79%` | 57 | 250 | `+67.0s` |
| `2026-11-30 06:30:19` | `0.0%` | `66.42%` | 138 | 286 | `+273.0s` |
| `2026-11-30 06:00:18` | `2.74%` | `79.25%` | 219 | 309 | `+184.9s` |
| `2026-11-30 05:30:18` | `4.31%` | `77.87%` | 255 | 311 | `+186.5s` |
| `2026-11-30 05:00:18` | `2.11%` | `74.91%` | 285 | 331 | `+183.4s` |
| `2026-11-30 04:30:20` | `1.92%` | `73.53%` | 312 | 332 | `+217.2s` |
| `2026-11-30 04:00:20` | `3.77%` | `77.12%` | 318 | 338 | `+212.2s` |
| `2026-11-30 03:30:22` | `4.56%` | `75.8%` | 329 | 355 | `+186.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T07:00:25.010000+00:00`.*
