# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Central Florida Regional Transportation Authority** in **Orlando, FL** (Orlando Metropolitan Area, Florida).
> **Transit System:** LYNX | **Location:** Orlando, FL | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-05T06:00:17.768000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`61.54%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `13` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `12` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+443.8s` (`+7.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+260.0s` (`+4.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 8 | 61.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 30.8% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 7.7% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17567** | 4 | 3 | 0 | **`0.0%`** | `50.0%` | `+6.5 min` |
| **Route 17585** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+6.4 min` |
| **Route 17604** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17600** | `+32.6 min (+1957.0s)` | `+32.6 min (+1957s)` | 1 | `0.0%` |
| **Route 17614** | `+9.6 min (+574.0s)` | `+9.6 min (+574s)` | 1 | `0.0%` |
| **Route 17567** | `+6.5 min (+387.5s)` | `+9.9 min (+592s)` | 3 | `50.0%` |
| **Route 17585** | `+6.4 min (+383.5s)` | `+9.5 min (+569s)` | 2 | `50.0%` |
| **Route 17574** | `+4.3 min (+260.0s)` | `+4.3 min (+260s)` | 1 | `100.0%` |
| **Route 17579** | `+3.7 min (+220.0s)` | `+3.7 min (+220s)` | 1 | `100.0%` |
| **Route 17604** | `+3.2 min (+192.5s)` | `+5.0 min (+297s)` | 2 | `100.0%` |
| **Route 17608** | `+0.9 min (+57.0s)` | `+0.9 min (+57s)` | 1 | `100.0%` |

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
| `2026-12-05 06:00:17` | `0.0%` | `61.54%` | 13 | 12 | `+443.8s` |
| `2026-12-05 05:30:17` | `0.0%` | `48.15%` | 27 | 23 | `+410.7s` |
| `2026-12-05 04:30:17` | `2.38%` | `70.73%` | 84 | 52 | `+252.6s` |
| `2026-12-05 03:30:18` | `0.0%` | `78.16%` | 174 | 88 | `+240.2s` |
| `2026-12-05 03:00:17` | `0.0%` | `79.46%` | 224 | 100 | `+229.1s` |
| `2026-12-05 02:30:17` | `0.36%` | `80.71%` | 281 | 114 | `+216.3s` |
| `2026-12-05 02:00:17` | `0.29%` | `82.27%` | 345 | 126 | `+199.5s` |
| `2026-12-05 01:00:17` | `1.29%` | `80.53%` | 464 | 154 | `+235.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T06:00:17.768000+00:00`.*
