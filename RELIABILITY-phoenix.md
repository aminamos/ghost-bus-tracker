# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-04T07:00:19.994000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`63.49%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `63` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `348` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+188.9s` (`+3.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+60.0s` (`+1.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 40 | 63.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 15.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 10 | 15.9% |
| 🔴 **Severe Delay** | Over 15m late | 3 | 4.8% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 5 | 5 | 0 | **`0.0%`** | `80.0%` | `+2.0 min` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `20.0%` | `+4.2 min` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-1.5s` |
| **Route 27** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+11.3 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+4.8 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+1.6 min` |
| **Route 17** | 2 | 3 | 0 | **`0.0%`** | `50.0%` | `+6.9 min` |
| **Route 13** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+16.0 min` |
| **Route 70** | 2 | 3 | 0 | **`0.0%`** | `50.0%` | `+0.8 min` |
| **Route 44** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.6 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 60** | `+50.4 min (+3022.0s)` | `+50.4 min (+3022s)` | 3 | `0.0%` |
| **Route 13** | `+16.0 min (+958.0s)` | `+29.7 min (+1784s)` | 2 | `50.0%` |
| **Route 27** | `+11.3 min (+677.5s)` | `+23.5 min (+1408s)` | 2 | `50.0%` |
| **Route 75** | `+10.8 min (+646.0s)` | `+10.8 min (+646s)` | 1 | `0.0%` |
| **Route 17** | `+6.9 min (+415.0s)` | `+9.5 min (+568s)` | 3 | `50.0%` |
| **Route 77** | `+5.6 min (+336.0s)` | `+5.6 min (+336s)` | 1 | `0.0%` |
| **Route 51** | `+5.2 min (+314.0s)` | `+5.2 min (+314s)` | 1 | `0.0%` |
| **Route 3** | `+4.8 min (+289.0s)` | `+5.0 min (+300s)` | 3 | `100.0%` |
| **Route 44** | `+4.6 min (+275.5s)` | `+10.2 min (+610s)` | 2 | `50.0%` |
| **Route 35** | `+4.2 min (+251.2s)` | `+12.7 min (+760s)` | 5 | `20.0%` |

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
| `2026-12-04 07:00:19` | `0.0%` | `63.49%` | 63 | 348 | `+188.9s` |
| `2026-12-04 06:30:20` | `0.0%` | `73.2%` | 153 | 384 | `+229.6s` |
| `2026-12-04 06:00:18` | `3.69%` | `75.1%` | 271 | 404 | `+180.6s` |
| `2026-12-04 05:30:20` | `2.79%` | `72.12%` | 323 | 426 | `+215.3s` |
| `2026-12-04 05:00:20` | `3.54%` | `70.82%` | 367 | 468 | `+210.3s` |
| `2026-12-04 04:30:18` | `3.47%` | `68.21%` | 404 | 491 | `+204.2s` |
| `2026-12-04 04:00:18` | `3.05%` | `77.48%` | 426 | 548 | `+175.6s` |
| `2026-12-04 03:30:20` | `2.67%` | `74.6%` | 449 | 594 | `+190.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:19.994000+00:00`.*
