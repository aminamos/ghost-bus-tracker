# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-02T07:00:17.447000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`64.29%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `56` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `56` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-21.5s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-1.0s` (`-0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 36 | 64.3% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 17 | 30.4% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 3.6% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.8% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 3 | 3 | 0 | **`0.0%`** | `33.33%` | `+11.3 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-136.0s` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-205.5s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+0.5 min` |
| **Route 18** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+1.9 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-60.0s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-87.5s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `+0.2 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `-112.0s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-37.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 10** | `+11.3 min (+676.7s)` | `+36.5 min (+2193s)` | 3 | `33.33%` |
| **Route 74** | `+5.6 min (+335.0s)` | `+5.6 min (+335s)` | 1 | `0.0%` |
| **Route 923** | `+3.3 min (+195.3s)` | `+5.5 min (+330s)` | 2 | `66.67%` |
| **Route 925** | `+2.4 min (+143.5s)` | `+4.2 min (+251s)` | 2 | `100.0%` |
| **Route 921** | `+2.4 min (+142.0s)` | `+4.1 min (+248s)` | 2 | `100.0%` |
| **Route 18** | `+1.9 min (+115.7s)` | `+4.2 min (+251s)` | 3 | `100.0%` |
| **Route 62** | `+1.6 min (+97.5s)` | `+4.0 min (+243s)` | 1 | `100.0%` |
| **Route 64** | `+0.6 min (+38.0s)` | `+1.3 min (+78s)` | 1 | `100.0%` |
| **Route 922** | `+0.6 min (+37.7s)` | `+1.1 min (+63s)` | 3 | `100.0%` |
| **Route 17** | `+0.5 min (+32.3s)` | `+1.8 min (+106s)` | 3 | `100.0%` |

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
| `2026-12-02 07:00:17` | `0.0%` | `64.29%` | 56 | 56 | `-21.5s` |
| `2026-12-02 06:30:17` | `0.0%` | `68.22%` | 107 | 107 | `-6.3s` |
| `2026-12-02 05:30:18` | `3.8%` | `60.66%` | 237 | 211 | `+1.3s` |
| `2026-12-02 05:00:17` | `3.83%` | `58.3%` | 287 | 259 | `-1.5s` |
| `2026-12-02 04:30:17` | `4.52%` | `59.25%` | 354 | 319 | `-1.1s` |
| `2026-12-02 03:30:17` | `6.79%` | `59.43%` | 442 | 387 | `+22.0s` |
| `2026-12-02 03:00:18` | `7.44%` | `60.05%` | 484 | 423 | `+31.8s` |
| `2026-12-02 02:30:17` | `7.3%` | `58.26%` | 534 | 460 | `+43.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-02T07:00:17.447000+00:00`.*
