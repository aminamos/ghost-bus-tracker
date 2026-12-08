# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Twin Cities)** in **Minneapolis–Saint Paul, MN** (Twin Cities Metropolitan Area, Minnesota).
> **Transit System:** Metro Transit | **Location:** Minneapolis–Saint Paul, MN | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-08T07:00:17.993000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`1.61%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`63.93%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `62` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `61` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `1` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-1.3s` (`-0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-9.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 39 | 62.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 18 | 29.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 4.8% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.6% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 1 | 1.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 10** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+1.6 min` |
| **Route 11** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-323.5s` |
| **Route 14** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-216.0s` |
| **Route 17** | 3 | 3 | 0 | **`0.0%`** | `0.0%` | `-178.3s` |
| **Route 18** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 2** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `+0.4 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-68.5s` |
| **Route 3** | 5 | 5 | 0 | **`0.0%`** | `40.0%` | `+0.2 min` |
| **Route 4** | 3 | 3 | 0 | **`0.0%`** | `66.67%` | `-65.0s` |
| **Route 5** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-278.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 922** | `+6.9 min (+415.5s)` | `+25.9 min (+1551s)` | 4 | `75.0%` |
| **Route 323** | `+4.8 min (+286.0s)` | `+4.8 min (+286s)` | 1 | `100.0%` |
| **Route 921** | `+4.3 min (+257.5s)` | `+4.8 min (+287s)` | 2 | `100.0%` |
| **Route 923** | `+2.3 min (+140.0s)` | `+4.8 min (+290s)` | 2 | `100.0%` |
| **Route 10** | `+1.6 min (+95.0s)` | `+5.3 min (+320s)` | 2 | `0.0%` |
| **Route 2** | `+0.4 min (+25.5s)` | `+2.6 min (+157s)` | 2 | `50.0%` |
| **Route 18** | `+0.2 min (+15.0s)` | `+1.3 min (+78s)` | 2 | `100.0%` |
| **Route 3** | `+0.2 min (+14.0s)` | `+5.1 min (+306s)` | 5 | `40.0%` |
| **Route 724** | `+0.2 min (+11.5s)` | `+1.4 min (+83s)` | 1 | `100.0%` |
| **Route 906** | `+0.0 min (+0.1s)` | `+0.0 min (+2s)` | 1 | `100.0%` |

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
| `937201` | Route 74 | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:17` | `1.61%` | `63.93%` | 62 | 61 | `-1.3s` |
| `2026-12-08 06:00:17` | `1.17%` | `63.91%` | 171 | 171 | `+5.2s` |
| `2026-12-08 04:00:17` | `3.64%` | `72.33%` | 385 | 379 | `+18.1s` |
| `2026-12-08 03:30:18` | `4.69%` | `68.0%` | 426 | 413 | `+15.1s` |
| `2026-12-08 03:00:17` | `4.74%` | `71.82%` | 464 | 447 | `+24.3s` |
| `2026-12-08 02:00:17` | `3.71%` | `69.5%` | 539 | 520 | `+28.9s` |
| `2026-12-08 01:30:17` | `3.57%` | `67.03%` | 588 | 563 | `+14.9s` |
| `2026-12-08 01:00:18` | `3.64%` | `63.7%` | 660 | 631 | `+9.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:17.993000+00:00`.*
