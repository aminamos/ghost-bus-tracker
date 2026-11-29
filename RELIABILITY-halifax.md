# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:19.677000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `206` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `206` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 206 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 1** | 64 | 0 | 64 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 56** | 30 | 0 | 30 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10C** | 29 | 0 | 29 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10B** | 29 | 0 | 29 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9B** | 19 | 0 | 19 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9A** | 18 | 0 | 18 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 72** | 17 | 0 | 17 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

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
| `4656150` | Route 56 | `18:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656157` | Route 56 | `22:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649981` | Route 10C | `17:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4658249` | Route 72 | `21:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656152` | Route 56 | `19:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656147` | Route 56 | `17:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649680` | Route 10B | `20:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649682` | Route 10B | `22:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649684` | Route 10B | `24:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656155` | Route 56 | `21:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656148` | Route 56 | `17:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649674` | Route 10B | `16:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656156` | Route 56 | `21:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4649986` | Route 10C | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4656145` | Route 56 | `16:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:19` | `100.0%` | `0.0%` | 206 | 0 | `+0.0s` |
| `2026-11-29 06:30:20` | `100.0%` | `0.0%` | 206 | 0 | `+0.0s` |
| `2026-11-29 06:00:17` | `0.0%` | `0.0%` | 2 | 1 | `+0.0s` |
| `2026-11-29 05:30:17` | `0.0%` | `66.67%` | 3 | 4 | `+299.3s` |
| `2026-11-29 05:00:19` | `0.0%` | `50.0%` | 18 | 17 | `+278.2s` |
| `2026-11-29 04:30:18` | `2.13%` | `65.0%` | 47 | 39 | `+249.2s` |
| `2026-11-29 04:00:19` | `3.75%` | `67.65%` | 80 | 52 | `+199.8s` |
| `2026-11-29 03:30:18` | `7.44%` | `64.76%` | 121 | 70 | `+162.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:19.677000+00:00`.*
