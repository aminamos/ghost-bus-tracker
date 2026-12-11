# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.765000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`94.93%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `217` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `11` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `206` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-13.5s` (`-0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-13.5s` (`-0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 206 | 94.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5799** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5783** | 78 | 2 | 76 | **`97.44%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 56 | 1 | 54 | **`96.43%`** | `100.0%` | `-13.5s` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 5780** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| **Route 5782** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2200814` | Route 5799 | `19:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200780` | Route 5799 | `11:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200809` | Route 5799 | `17:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200797` | Route 5799 | `15:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200803` | Route 5799 | `16:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200791` | Route 5799 | `14:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200783` | Route 5799 | `12:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200787` | Route 5799 | `13:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200779` | Route 5799 | `11:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200765` | Route 5799 | `08:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200775` | Route 5799 | `10:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200812` | Route 5799 | `18:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200817` | Route 5799 | `19:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200819` | Route 5799 | `20:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200822` | Route 5799 | `21:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `94.93%` | `100.0%` | 217 | 11 | `-13.5s` |
| `2026-12-11 06:30:18` | `80.78%` | `100.0%` | 255 | 49 | `-1.5s` |
| `2026-12-11 06:00:17` | `70.88%` | `100.0%` | 285 | 76 | `-1.7s` |
| `2026-12-11 05:30:23` | `70.03%` | `100.0%` | 297 | 86 | `-8.6s` |
| `2026-12-11 05:00:17` | `3.16%` | `83.33%` | 95 | 90 | `-0.3s` |
| `2026-12-11 04:30:22` | `6.12%` | `100.0%` | 98 | 91 | `+19.8s` |
| `2026-12-11 04:00:18` | `6.93%` | `100.0%` | 101 | 93 | `+30.3s` |
| `2026-12-11 03:30:17` | `9.35%` | `100.0%` | 107 | 97 | `+61.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.765000+00:00`.*
