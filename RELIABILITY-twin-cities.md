# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-30T06:30:17.838000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`79.57%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `93` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `93` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+37.9s` (`+0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+10.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 74 | 79.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 15 | 16.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 4 | 4.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 11** | 4 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-2.0s` |
| **Route 17** | 5 | 4 | 0 | **`0.0%`** | `80.0%` | `-35.0s` |
| **Route 18** | 5 | 5 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 22** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-73.5s` |
| **Route 3** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `+0.9 min` |
| **Route 323** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 9** | `+7.5 min (+447.0s)` | `+7.5 min (+447s)` | 1 | `0.0%` |
| **Route 922** | `+4.1 min (+247.2s)` | `+8.6 min (+514s)` | 4 | `75.0%` |
| **Route 54** | `+3.7 min (+223.5s)` | `+7.4 min (+445s)` | 2 | `50.0%` |
| **Route 7** | `+2.9 min (+171.0s)` | `+2.9 min (+171s)` | 1 | `100.0%` |
| **Route 923** | `+2.8 min (+170.0s)` | `+8.3 min (+498s)` | 4 | `80.0%` |
| **Route 38** | `+2.4 min (+142.0s)` | `+2.4 min (+142s)` | 1 | `100.0%` |
| **Route 901** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |
| **Route 724** | `+1.7 min (+104.0s)` | `+1.7 min (+104s)` | 1 | `100.0%` |
| **Route 925** | `+1.7 min (+102.0s)` | `+4.9 min (+296s)` | 3 | `100.0%` |
| **Route 4** | `+1.4 min (+83.4s)` | `+2.7 min (+164s)` | 4 | `100.0%` |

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
| `2026-11-30 06:30:17` | `0.0%` | `79.57%` | 93 | 93 | `+37.9s` |
| `2026-11-30 06:00:17` | `1.42%` | `63.31%` | 141 | 139 | `+7.6s` |
| `2026-11-30 05:30:17` | `2.72%` | `67.6%` | 184 | 179 | `+45.5s` |
| `2026-11-30 05:00:17` | `3.98%` | `72.35%` | 226 | 217 | `+42.5s` |
| `2026-11-30 04:00:18` | `6.0%` | `71.99%` | 300 | 282 | `+65.8s` |
| `2026-11-30 03:30:17` | `7.14%` | `71.14%` | 322 | 298 | `-13.8s` |
| `2026-11-30 03:00:17` | `7.4%` | `72.7%` | 365 | 338 | `+42.9s` |
| `2026-11-30 02:00:18` | `11.63%` | `76.78%` | 430 | 379 | `+61.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-30T06:30:17.838000+00:00`.*
