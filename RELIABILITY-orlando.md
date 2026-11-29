# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Central Florida Regional Transportation Authority** in **Orlando, FL** (Orlando Metropolitan Area, Florida).
> **Transit System:** LYNX | **Location:** Orlando, FL | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-29T06:00:17.469000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`55.56%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `9` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `9` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+329.0s` (`+5.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+249.0s` (`+4.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 5 | 55.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 44.4% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17585** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+8.7 min` |
| **Route 17567** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+3.9 min` |
| **Route 17604** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17585** | `+8.7 min (+521.5s)` | `+14.3 min (+860s)` | 2 | `50.0%` |
| **Route 17592** | `+8.1 min (+484.0s)` | `+8.1 min (+484s)` | 1 | `0.0%` |
| **Route 17604** | `+4.9 min (+292.0s)` | `+6.7 min (+402s)` | 2 | `50.0%` |
| **Route 17579** | `+4.2 min (+249.0s)` | `+4.2 min (+249s)` | 1 | `100.0%` |
| **Route 17567** | `+3.9 min (+234.5s)` | `+7.5 min (+449s)` | 2 | `50.0%` |
| **Route 17608** | `+2.2 min (+132.0s)` | `+2.2 min (+132s)` | 1 | `100.0%` |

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
| `2026-11-29 06:00:17` | `0.0%` | `55.56%` | 9 | 9 | `+329.0s` |
| `2026-11-29 05:30:17` | `0.0%` | `63.16%` | 19 | 18 | `+301.9s` |
| `2026-11-29 04:30:17` | `1.52%` | `63.08%` | 66 | 48 | `+341.3s` |
| `2026-11-29 03:30:17` | `0.0%` | `70.63%` | 143 | 83 | `+261.8s` |
| `2026-11-29 01:30:17` | `0.29%` | `84.48%` | 349 | 121 | `+140.0s` |
| `2026-11-28 22:30:17` | `0.59%` | `88.2%` | 682 | 169 | `+138.7s` |
| `2026-11-28 22:00:17` | `0.86%` | `89.35%` | 701 | 165 | `+127.7s` |
| `2026-11-28 21:30:17` | `4.03%` | `90.76%` | 744 | 163 | `+117.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T06:00:17.469000+00:00`.*
