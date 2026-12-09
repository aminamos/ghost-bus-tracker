# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.767000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.81%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `215` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `8` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `206` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-26.0s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-26.0s` (`-0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 206 | 95.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5799** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5783** | 77 | 1 | 76 | **`98.7%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 56 | 1 | 54 | **`96.43%`** | `100.0%` | `-26.0s` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| **Route 5782** | ~20.0m | ~20.0m | **`+0.0 min`** | `97.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2200755` | Route 5799 | `05:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200765` | Route 5799 | `08:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200775` | Route 5799 | `10:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200783` | Route 5799 | `12:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200779` | Route 5799 | `11:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200787` | Route 5799 | `13:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200776` | Route 5799 | `10:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200803` | Route 5799 | `16:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200797` | Route 5799 | `15:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200791` | Route 5799 | `14:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200800` | Route 5799 | `16:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200762` | Route 5799 | `07:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200754` | Route 5799 | `05:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200822` | Route 5799 | `21:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200772` | Route 5799 | `09:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `95.81%` | `100.0%` | 215 | 8 | `-26.0s` |
| `2026-12-09 06:30:18` | `79.38%` | `100.0%` | 257 | 50 | `+50.8s` |
| `2026-12-09 06:00:17` | `70.88%` | `90.91%` | 285 | 76 | `-6.7s` |
| `2026-12-09 05:30:18` | `68.58%` | `100.0%` | 296 | 85 | `+28.1s` |
| `2026-12-09 05:00:17` | `5.21%` | `88.89%` | 96 | 89 | `+29.8s` |
| `2026-12-09 04:30:20` | `7.92%` | `100.0%` | 101 | 91 | `+62.2s` |
| `2026-12-09 04:00:19` | `9.52%` | `100.0%` | 105 | 92 | `+35.5s` |
| `2026-12-09 03:30:20` | `12.93%` | `100.0%` | 116 | 99 | `+55.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.767000+00:00`.*
