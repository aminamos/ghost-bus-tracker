# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-05T06:00:17.811000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`1.62%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`67.9%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `185` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `162` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `3` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+26.8s` (`+0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+4.5s` (`+0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 110 | 59.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 45 | 24.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 6 | 3.2% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 0.5% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 3 | 1.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 20 | 10.8% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 724** | 4 | 2 | 1 | **`25.0%`** | `33.33%` | `-12.3s` |
| **Route 64** | 6 | 3 | 1 | **`16.67%`** | `60.0%` | `+0.2 min` |
| **Route 18** | 10 | 7 | 1 | **`10.0%`** | `88.89%` | `+2.4 min` |
| **Route 10** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `+0.5 min` |
| **Route 11** | 5 | 4 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 14** | 6 | 4 | 0 | **`0.0%`** | `33.33%` | `+0.1 min` |
| **Route 17** | 6 | 4 | 0 | **`0.0%`** | `66.67%` | `-6.7s` |
| **Route 2** | 6 | 4 | 0 | **`0.0%`** | `100.0%` | `-6.8s` |
| **Route 22** | 5 | 5 | 0 | **`0.0%`** | `60.0%` | `-59.2s` |
| **Route 3** | 7 | 6 | 0 | **`0.0%`** | `28.57%` | `+1.9 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 902** | `+3.8 min (+225.0s)` | `+4.5 min (+270s)` | 2 | `100.0%` |
| **Route 54** | `+3.2 min (+194.6s)` | `+10.2 min (+609s)` | 4 | `80.0%` |
| **Route 18** | `+2.4 min (+146.9s)` | `+13.1 min (+788s)` | 7 | `88.89%` |
| **Route 923** | `+2.2 min (+132.2s)` | `+5.2 min (+312s)` | 3 | `83.33%` |
| **Route 65** | `+2.2 min (+130.5s)` | `+2.8 min (+166s)` | 1 | `100.0%` |
| **Route 904** | `+2.1 min (+125.3s)` | `+4.0 min (+240s)` | 3 | `100.0%` |
| **Route 3** | `+1.9 min (+112.0s)` | `+15.1 min (+906s)` | 6 | `28.57%` |
| **Route 9** | `+1.7 min (+99.3s)` | `+4.3 min (+257s)` | 3 | `100.0%` |
| **Route 925** | `+1.4 min (+82.6s)` | `+2.6 min (+158s)` | 3 | `100.0%` |
| **Route 924** | `+1.3 min (+76.2s)` | `+12.3 min (+741s)` | 7 | `62.5%` |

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
| `933633` | Route 18 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `776840` | Route 64 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `901689` | Route 724 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 06:00:17` | `1.62%` | `67.9%` | 185 | 162 | `+26.8s` |
| `2026-12-05 05:30:17` | `2.77%` | `61.29%` | 253 | 217 | `+45.1s` |
| `2026-12-05 04:30:17` | `4.31%` | `58.42%` | 348 | 303 | `+46.0s` |
| `2026-12-05 04:00:18` | `4.76%` | `58.29%` | 399 | 350 | `+44.6s` |
| `2026-12-05 03:30:18` | `6.42%` | `60.81%` | 467 | 393 | `+27.6s` |
| `2026-12-05 03:00:17` | `7.68%` | `62.23%` | 508 | 421 | `+47.0s` |
| `2026-12-05 02:30:17` | `7.82%` | `61.0%` | 550 | 459 | `+49.1s` |
| `2026-12-05 02:00:17` | `7.69%` | `61.55%` | 598 | 489 | `+31.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T06:00:17.811000+00:00`.*
