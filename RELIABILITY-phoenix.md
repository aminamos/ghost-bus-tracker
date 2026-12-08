# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Valley Metro** in **Phoenix, AZ** (Phoenix–Mesa Metropolitan Area, Arizona).
> **Transit System:** Valley Metro | **Location:** Phoenix, AZ | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-08T07:00:20.499000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`70.49%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `62` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `335` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+255.8s` (`+4.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+44.0s` (`+0.7 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 43 | 69.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 10 | 16.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 6.5% |
| 🔴 **Severe Delay** | Over 15m late | 4 | 6.5% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 1.6% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `-19.2s` |
| **Route 35** | 5 | 5 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 16** | 2 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.0 min` |
| **Route 27** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+31.3 min` |
| **Route 3** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 51** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+11.4 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.6 min` |
| **Route 17** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.7 min` |
| **Route 28** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+57.9 min` |
| **Route 70** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-117.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 28** | `+57.9 min (+3476.5s)` | `+65.9 min (+3955s)` | 2 | `0.0%` |
| **Route 27** | `+31.3 min (+1876.3s)` | `+90.8 min (+5449s)` | 3 | `66.67%` |
| **Route 51** | `+11.4 min (+686.0s)` | `+16.2 min (+974s)` | 3 | `0.0%` |
| **Route 45** | `+6.0 min (+363.0s)` | `+6.0 min (+363s)` | 1 | `0.0%` |
| **Route 90** | `+4.7 min (+279.0s)` | `+4.7 min (+279s)` | 1 | `100.0%` |
| **Route 32** | `+3.5 min (+207.0s)` | `+3.5 min (+207s)` | 1 | `100.0%` |
| **Route 29** | `+3.3 min (+195.5s)` | `+5.3 min (+316s)` | 2 | `50.0%` |
| **Route 17** | `+2.7 min (+161.5s)` | `+3.0 min (+179s)` | 2 | `100.0%` |
| **Route 0** | `+2.5 min (+150.0s)` | `+5.6 min (+336s)` | 2 | `50.0%` |
| **Route 138** | `+2.1 min (+129.0s)` | `+2.1 min (+129s)` | 1 | `100.0%` |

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
| `2026-12-08 07:00:20` | `0.0%` | `70.49%` | 62 | 335 | `+255.8s` |
| `2026-12-08 06:30:25` | `0.7%` | `76.81%` | 142 | 373 | `+158.0s` |
| `2026-12-08 06:00:20` | `4.62%` | `75.72%` | 260 | 396 | `+178.9s` |
| `2026-12-08 05:30:24` | `4.59%` | `77.54%` | 305 | 420 | `+184.4s` |
| `2026-12-08 05:00:30` | `3.6%` | `77.29%` | 361 | 485 | `+198.7s` |
| `2026-12-08 04:30:29` | `3.88%` | `74.59%` | 387 | 508 | `+200.6s` |
| `2026-12-08 04:00:18` | `2.14%` | `79.0%` | 420 | 556 | `+196.3s` |
| `2026-12-08 03:30:20` | `3.46%` | `80.25%` | 434 | 586 | `+170.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:20.499000+00:00`.*
