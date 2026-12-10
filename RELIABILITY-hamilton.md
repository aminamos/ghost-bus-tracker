# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:20.678000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`94.5%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `218` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `12` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `206` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-25.0s` (`-0.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-25.0s` (`-0.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 206 | 94.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5799** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5783** | 78 | 2 | 76 | **`97.44%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 56 | 1 | 54 | **`96.43%`** | `100.0%` | `-25.0s` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 5828** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| **Route 5782** | ~20.0m | ~20.0m | **`+0.0 min`** | `97.9 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2200773` | Route 5799 | `09:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200763` | Route 5799 | `07:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200770` | Route 5799 | `09:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200829` | Route 5799 | `23:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200759` | Route 5799 | `06:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200789` | Route 5799 | `13:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200785` | Route 5799 | `12:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200781` | Route 5799 | `11:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200777` | Route 5799 | `10:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200768` | Route 5799 | `08:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200757` | Route 5799 | `06:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200825` | Route 5799 | `22:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200823` | Route 5799 | `21:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200820` | Route 5799 | `20:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200815` | Route 5799 | `19:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:20` | `94.5%` | `100.0%` | 218 | 12 | `-25.0s` |
| `2026-12-10 06:30:18` | `80.0%` | `100.0%` | 255 | 50 | `+14.1s` |
| `2026-12-10 06:00:18` | `71.13%` | `100.0%` | 284 | 75 | `+34.0s` |
| `2026-12-10 05:00:18` | `9.28%` | `85.71%` | 97 | 90 | `+76.9s` |
| `2026-12-10 04:30:20` | `9.9%` | `88.89%` | 101 | 91 | `+84.9s` |
| `2026-12-10 04:00:20` | `10.48%` | `81.82%` | 105 | 92 | `+103.8s` |
| `2026-12-10 03:30:17` | `13.27%` | `81.82%` | 113 | 96 | `+128.3s` |
| `2026-12-10 02:30:17` | `16.79%` | `84.62%` | 137 | 112 | `+29.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:20.678000+00:00`.*
