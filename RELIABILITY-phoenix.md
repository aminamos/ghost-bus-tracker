# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-02T07:00:18.312000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`53.97%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `63` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `350` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+250.4s` (`+4.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+90.0s` (`+1.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 34 | 54.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 11 | 17.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 15 | 23.8% |
| 🔴 **Severe Delay** | Over 15m late | 3 | 4.8% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `+0.5 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-26.0s` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+1.5 min` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+2.7 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+15.3 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+35.1 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+2.5 min` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 70** | `+35.1 min (+2107.0s)` | `+69.9 min (+4192s)` | 2 | `50.0%` |
| **Route 17** | `+15.3 min (+919.0s)` | `+17.6 min (+1056s)` | 2 | `0.0%` |
| **Route 45** | `+11.2 min (+670.0s)` | `+11.2 min (+670s)` | 1 | `0.0%` |
| **Route 32** | `+10.8 min (+647.0s)` | `+10.8 min (+647s)` | 1 | `0.0%` |
| **Route S** | `+8.5 min (+510.0s)` | `+8.5 min (+510s)` | 1 | `0.0%` |
| **Route B** | `+6.8 min (+405.0s)` | `+21.0 min (+1260s)` | 8 | `50.0%` |
| **Route A** | `+5.6 min (+336.0s)` | `+14.0 min (+840s)` | 5 | `60.0%` |
| **Route 51** | `+4.8 min (+285.0s)` | `+4.8 min (+285s)` | 1 | `100.0%` |
| **Route DBUZ** | `+4.5 min (+267.0s)` | `+4.5 min (+267s)` | 1 | `100.0%` |
| **Route 7** | `+3.5 min (+212.8s)` | `+11.1 min (+667s)` | 4 | `50.0%` |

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
| `2026-12-02 07:00:18` | `0.0%` | `53.97%` | 63 | 350 | `+250.4s` |
| `2026-12-02 06:30:18` | `0.0%` | `66.23%` | 155 | 391 | `+199.7s` |
| `2026-12-02 06:00:19` | `3.82%` | `78.09%` | 262 | 420 | `+125.4s` |
| `2026-12-02 05:30:20` | `4.28%` | `79.58%` | 304 | 477 | `+170.7s` |
| `2026-12-02 05:00:18` | `4.82%` | `76.65%` | 353 | 505 | `+179.0s` |
| `2026-12-02 04:30:19` | `5.28%` | `80.85%` | 379 | 506 | `+182.4s` |
| `2026-12-02 04:00:28` | `3.12%` | `82.46%` | 417 | 572 | `+179.1s` |
| `2026-12-02 03:30:18` | `4.12%` | `80.43%` | 437 | 615 | `+165.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:18.312000+00:00`.*
