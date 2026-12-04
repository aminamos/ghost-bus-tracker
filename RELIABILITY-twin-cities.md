# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-04T07:00:17.948000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`64.91%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `57` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `57` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+42.7s` (`+0.7 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+12.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 37 | 64.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 15 | 26.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 8.8% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-27.0s` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-40.0s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+1.1 min` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-17.0s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-217.5s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `-0.2s` |
| **Route 36** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.9 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.1 min` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-88.5s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 54** | `+8.9 min (+536.0s)` | `+8.9 min (+536s)` | 1 | `0.0%` |
| **Route 515** | `+6.8 min (+409.0s)` | `+6.8 min (+409s)` | 1 | `0.0%` |
| **Route 36** | `+4.9 min (+295.0s)` | `+10.0 min (+601s)` | 2 | `50.0%` |
| **Route 923** | `+3.6 min (+214.7s)` | `+7.8 min (+467s)` | 2 | `66.67%` |
| **Route 62** | `+2.8 min (+166.5s)` | `+5.4 min (+324s)` | 1 | `50.0%` |
| **Route 921** | `+2.2 min (+133.0s)` | `+4.2 min (+254s)` | 2 | `100.0%` |
| **Route 924** | `+1.7 min (+99.8s)` | `+4.5 min (+268s)` | 4 | `100.0%` |
| **Route 922** | `+1.2 min (+70.8s)` | `+3.1 min (+184s)` | 4 | `100.0%` |
| **Route 17** | `+1.1 min (+68.7s)` | `+3.6 min (+214s)` | 3 | `66.67%` |
| **Route 323** | `+1.1 min (+66.0s)` | `+1.1 min (+66s)` | 1 | `100.0%` |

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
| `2026-12-04 07:00:17` | `0.0%` | `64.91%` | 57 | 57 | `+42.7s` |
| `2026-12-04 06:30:18` | `0.0%` | `69.44%` | 108 | 108 | `+35.5s` |
| `2026-12-04 05:00:17` | `5.32%` | `60.7%` | 282 | 257 | `+8.5s` |
| `2026-12-04 04:30:17` | `5.73%` | `62.7%` | 349 | 319 | `+12.2s` |
| `2026-12-04 04:00:17` | `7.21%` | `61.26%` | 402 | 364 | `+29.3s` |
| `2026-12-04 03:00:17` | `7.34%` | `59.58%` | 477 | 433 | `+40.8s` |
| `2026-12-04 02:30:18` | `7.36%` | `60.3%` | 516 | 461 | `+36.9s` |
| `2026-12-04 02:00:18` | `6.85%` | `60.4%` | 555 | 500 | `+30.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T07:00:17.948000+00:00`.*
