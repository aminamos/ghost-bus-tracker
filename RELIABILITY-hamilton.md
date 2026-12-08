# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-08T07:00:20.307000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.07%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `223` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `10` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `212` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-16.5s` (`-0.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-16.5s` (`-0.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 2 | 0.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 212 | 95.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5799** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5823** | 4 | 0 | 4 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5831** | 2 | 0 | 2 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5783** | 78 | 2 | 76 | **`97.44%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 56 | 1 | 54 | **`96.43%`** | `100.0%` | `-16.5s` |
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
| **Route 5782** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.6 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `2200820` | Route 5799 | `20:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200823` | Route 5799 | `21:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200825` | Route 5799 | `22:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200777` | Route 5799 | `10:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200829` | Route 5799 | `23:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200759` | Route 5799 | `06:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200770` | Route 5799 | `09:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200757` | Route 5799 | `06:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200768` | Route 5799 | `08:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200785` | Route 5799 | `12:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200789` | Route 5799 | `13:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200763` | Route 5799 | `07:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200773` | Route 5799 | `09:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200760` | Route 5799 | `07:03:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2200771` | Route 5799 | `09:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 07:00:20` | `95.07%` | `100.0%` | 223 | 10 | `-16.5s` |
| `2026-12-08 06:00:18` | `71.23%` | `100.0%` | 292 | 77 | `+4.7s` |
| `2026-12-08 05:30:23` | `68.75%` | `100.0%` | 304 | 87 | `+34.2s` |
| `2026-12-08 04:00:17` | `8.65%` | `100.0%` | 104 | 94 | `+55.2s` |
| `2026-12-08 03:30:20` | `11.61%` | `100.0%` | 112 | 98 | `+54.4s` |
| `2026-12-08 03:00:18` | `12.6%` | `90.91%` | 127 | 109 | `+18.9s` |
| `2026-12-08 02:30:26` | `13.87%` | `90.91%` | 137 | 116 | `+5.4s` |
| `2026-12-08 02:00:17` | `16.9%` | `87.5%` | 142 | 120 | `+96.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T07:00:20.307000+00:00`.*
