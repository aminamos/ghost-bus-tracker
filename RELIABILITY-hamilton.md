# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T07:00:33.139000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`94.22%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `173` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `11` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `163` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+136.0s` (`+2.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+136.0s` (`+2.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 0.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 163 | 94.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5799** | 47 | 0 | 47 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 5782** | 51 | 1 | 50 | **`98.04%`** | `100.0%` | `+2.3 min` |
| **Route 5783** | 68 | 2 | 66 | **`97.06%`** | `0.0%` | `N/A` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 5782** | `+2.3 min (+136.0s)` | `+2.3 min (+136s)` | 1 | `100.0%` |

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
| `2189971` | Route 5782 | `05:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189975` | Route 5782 | `07:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189979` | Route 5782 | `09:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189986` | Route 5782 | `11:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189993` | Route 5782 | `13:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190000` | Route 5782 | `16:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190005` | Route 5782 | `18:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190009` | Route 5782 | `20:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190013` | Route 5782 | `22:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190017` | Route 5782 | `24:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189972` | Route 5782 | `05:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189976` | Route 5782 | `07:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189981` | Route 5782 | `09:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189988` | Route 5782 | `12:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2189995` | Route 5782 | `14:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-13 05:30:38` | `65.15%` | `100.0%` | 241 | 82 | `+40.5s` |
| `2026-12-13 05:00:18` | `5.32%` | `100.0%` | 94 | 88 | `+72.1s` |
| `2026-12-13 04:30:18` | `7.84%` | `100.0%` | 102 | 94 | `+72.2s` |
| `2026-12-13 04:00:20` | `10.28%` | `100.0%` | 107 | 94 | `+70.3s` |
| `2026-12-13 03:30:22` | `13.51%` | `100.0%` | 111 | 95 | `+117.7s` |
| `2026-12-13 03:00:23` | `14.88%` | `100.0%` | 121 | 102 | `+96.4s` |
| `2026-12-13 02:30:21` | `16.15%` | `100.0%` | 130 | 109 | `+58.3s` |
| `2026-12-13 02:00:23` | `18.52%` | `100.0%` | 135 | 110 | `+59.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:33.139000+00:00`.*
