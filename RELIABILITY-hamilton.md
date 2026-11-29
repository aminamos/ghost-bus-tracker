# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:19.950000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`95.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `140` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `8` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `133` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+146.0s` (`+2.4 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+146.0s` (`+2.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 0.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 133 | 95.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5794** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5783** | 60 | 1 | 59 | **`98.33%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 37 | 1 | 36 | **`97.3%`** | `100.0%` | `+2.4 min` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 5782** | `+2.4 min (+146.0s)` | `+2.4 min (+146s)` | 1 | `100.0%` |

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
| `2190835` | Route 5783 | `23:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190823` | Route 5783 | `20:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190808` | Route 5783 | `16:52:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190788` | Route 5783 | `12:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190773` | Route 5783 | `09:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190761` | Route 5783 | `07:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190833` | Route 5783 | `22:45:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190821` | Route 5783 | `19:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190806` | Route 5783 | `16:32:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190830` | Route 5783 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190818` | Route 5783 | `18:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190803` | Route 5783 | `15:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190772` | Route 5783 | `09:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190757` | Route 5783 | `06:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190812` | Route 5783 | `17:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:19` | `95.0%` | `100.0%` | 140 | 8 | `+146.0s` |
| `2026-11-29 06:30:20` | `77.91%` | `66.67%` | 172 | 40 | `+301.0s` |
| `2026-11-29 06:00:17` | `66.67%` | `100.0%` | 201 | 68 | `+60.0s` |
| `2026-11-29 05:30:17` | `62.79%` | `100.0%` | 215 | 81 | `+49.0s` |
| `2026-11-29 05:00:20` | `3.33%` | `85.71%` | 90 | 87 | `+139.7s` |
| `2026-11-29 04:30:18` | `5.15%` | `75.0%` | 97 | 93 | `+273.9s` |
| `2026-11-29 04:00:20` | `7.07%` | `100.0%` | 99 | 93 | `+87.4s` |
| `2026-11-29 03:00:19` | `9.82%` | `83.33%` | 112 | 101 | `+278.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:19.950000+00:00`.*
