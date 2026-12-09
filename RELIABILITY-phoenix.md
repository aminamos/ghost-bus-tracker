# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-09T07:00:18.186000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`67.24%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `58` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `341` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+86.9s` (`+1.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+39.5s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 67.2% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 12 | 20.7% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 10.3% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.7% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 5 | 6 | 0 | **`0.0%`** | `80.0%` | `+2.6 min` |
| **Route 35** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `-13.5s` |
| **Route 16** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+2.7 min` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+3.4 min` |
| **Route 3** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.3 min` |
| **Route 41** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+5.3 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.8 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-103.0s` |
| **Route 50** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 0** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-67.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 51** | `+8.6 min (+515.0s)` | `+8.6 min (+515s)` | 1 | `0.0%` |
| **Route 138** | `+5.9 min (+356.0s)` | `+5.9 min (+356s)` | 1 | `0.0%` |
| **Route 41** | `+5.3 min (+315.3s)` | `+16.4 min (+982s)` | 3 | `33.33%` |
| **Route 27** | `+3.4 min (+205.3s)` | `+12.2 min (+731s)` | 3 | `33.33%` |
| **Route 72** | `+2.8 min (+169.0s)` | `+2.8 min (+169s)` | 1 | `100.0%` |
| **Route 17** | `+2.8 min (+167.0s)` | `+3.1 min (+188s)` | 2 | `100.0%` |
| **Route 32** | `+2.8 min (+166.0s)` | `+2.8 min (+166s)` | 1 | `100.0%` |
| **Route 29** | `+2.8 min (+166.0s)` | `+4.4 min (+262s)` | 2 | `100.0%` |
| **Route 16** | `+2.7 min (+162.5s)` | `+6.0 min (+363s)` | 2 | `50.0%` |
| **Route 19** | `+2.6 min (+156.4s)` | `+13.7 min (+820s)` | 6 | `80.0%` |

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
| `2026-12-09 07:00:18` | `0.0%` | `67.24%` | 58 | 341 | `+86.9s` |
| `2026-12-09 06:30:19` | `0.0%` | `72.97%` | 148 | 387 | `+94.6s` |
| `2026-12-09 06:00:18` | `3.73%` | `80.62%` | 268 | 420 | `+120.3s` |
| `2026-12-09 05:30:19` | `3.54%` | `78.67%` | 311 | 458 | `+153.5s` |
| `2026-12-09 05:00:18` | `3.87%` | `78.16%` | 362 | 504 | `+172.0s` |
| `2026-12-09 04:30:20` | `4.31%` | `78.78%` | 394 | 528 | `+180.1s` |
| `2026-12-09 04:00:20` | `3.1%` | `77.34%` | 419 | 582 | `+191.1s` |
| `2026-12-09 03:30:20` | `4.45%` | `75.49%` | 427 | 601 | `+194.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:18.186000+00:00`.*
