# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Halifax Transit** in **Halifax, NS** (Halifax Regional Municipality, Nova Scotia).
> **Transit System:** Halifax Transit | **Location:** Halifax, NS | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:32.995000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`100.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `184` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `0` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `184` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 184 | 100.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 56** | 36 | 0 | 36 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10C** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 10B** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 72** | 31 | 0 | 31 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9B** | 28 | 0 | 28 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 9A** | 27 | 0 | 27 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `4696991` | Route 56 | `06:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702300` | Route 9A | `07:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702553` | Route 9B | `08:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702556` | Route 9B | `10:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702559` | Route 9B | `13:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702562` | Route 9B | `15:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4702565` | Route 9B | `17:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4703041` | Route 9B | `19:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4703044` | Route 9B | `21:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4696992` | Route 56 | `07:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4696999` | Route 56 | `10:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697002` | Route 56 | `12:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697015` | Route 56 | `18:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697018` | Route 56 | `20:17:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4697023` | Route 56 | `22:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 07:00:32` | `100.0%` | `0.0%` | 184 | 0 | `+0.0s` |
| `2026-12-12 06:30:32` | `100.0%` | `0.0%` | 184 | 0 | `+0.0s` |
| `2026-12-12 06:00:23` | `50.0%` | `0.0%` | 2 | 1 | `-127.0s` |
| `2026-12-12 05:30:20` | `11.11%` | `75.0%` | 9 | 6 | `+8.2s` |
| `2026-12-12 05:00:17` | `9.09%` | `66.67%` | 33 | 24 | `-14.1s` |
| `2026-12-12 04:30:18` | `4.69%` | `75.0%` | 64 | 45 | `+1.2s` |
| `2026-12-12 04:00:18` | `4.81%` | `80.0%` | 104 | 60 | `+44.8s` |
| `2026-12-12 03:30:18` | `6.15%` | `81.2%` | 130 | 70 | `+19.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:32.995000+00:00`.*
