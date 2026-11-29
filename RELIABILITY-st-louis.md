# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Metro Transit (Bi-State Development)** in **St. Louis, MO** (St. Louis Metropolitan Area, Missouri).
> **Transit System:** Metro Transit | **Location:** St. Louis, MO | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-11-29T07:00:20.081000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`76.47%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `35` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `21` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+190.6s` (`+3.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+180.0s` (`+3.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 13 | 37.1% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 2.9% |
| 🟡 **Minor Delay** | +5m to +15m late | 3 | 8.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 14 | 40.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 19778** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-60.0s` |
| **Route 19768** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |
| **Route 19792** | 3 | 3 | 0 | **`0.0%`** | `100.0%` | `+2.5 min` |
| **Route 19797** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+7.0 min` |
| **Route UNKNOWN** | 14 | 0 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19755** | `+12.0 min (+720.0s)` | `+12.0 min (+720s)` | 1 | `0.0%` |
| **Route 19775** | `+9.0 min (+540.0s)` | `+9.0 min (+540s)` | 1 | `0.0%` |
| **Route 19797** | `+7.0 min (+420.0s)` | `+7.0 min (+420s)` | 2 | `0.0%` |
| **Route 19787** | `+5.0 min (+300.0s)` | `+5.0 min (+300s)` | 1 | `100.0%` |
| **Route 19777** | `+5.0 min (+300.0s)` | `+5.0 min (+300s)` | 1 | `100.0%` |
| **Route 19759** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19781** | `+4.0 min (+240.0s)` | `+4.0 min (+240s)` | 1 | `100.0%` |
| **Route 19768** | `+2.5 min (+150.0s)` | `+4.0 min (+240s)` | 2 | `100.0%` |
| **Route 19792** | `+2.5 min (+150.0s)` | `+3.0 min (+180s)` | 3 | `100.0%` |
| **Route 19749** | `+2.0 min (+120.0s)` | `+2.0 min (+120s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 19792** | ~17.5m | ~17.5m | **`+0.0 min`** | `97.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:20` | `0.0%` | `76.47%` | 35 | 21 | `+190.6s` |
| `2026-11-29 06:30:20` | `0.0%` | `69.44%` | 59 | 45 | `+151.7s` |
| `2026-11-29 06:00:17` | `0.0%` | `88.0%` | 77 | 63 | `+94.8s` |
| `2026-11-29 05:30:17` | `0.0%` | `69.39%` | 70 | 59 | `+122.4s` |
| `2026-11-29 05:00:20` | `0.0%` | `75.0%` | 76 | 67 | `+162.7s` |
| `2026-11-29 04:30:18` | `0.0%` | `85.25%` | 78 | 71 | `+150.5s` |
| `2026-11-29 04:00:20` | `0.0%` | `87.88%` | 84 | 77 | `+130.0s` |
| `2026-11-29 03:30:18` | `0.0%` | `86.36%` | 92 | 77 | `+151.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:20.081000+00:00`.*
