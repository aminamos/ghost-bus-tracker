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
| **Route 5799** | 47 | 0 | 47 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 5782** | 51 | 1 | 50 | **`98.04%`** | `100.0%` | `+2.3 min` |
| **Route 5783** | 68 | 2 | 66 | **`97.06%`** | `0.0%` | `+0.0s` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `2026-12-12 07:00:33` | `94.22%` | `100.0%` | 173 | 11 | `+136.0s` |
| `2026-12-12 06:30:17` | `77.36%` | `100.0%` | 212 | 50 | `+6.5s` |
| `2026-12-12 06:00:24` | `67.08%` | `100.0%` | 243 | 78 | `+13.5s` |
| `2026-12-12 05:30:21` | `66.14%` | `80.0%` | 254 | 87 | `+59.6s` |
| `2026-12-12 05:00:17` | `6.19%` | `100.0%` | 97 | 90 | `+50.6s` |
| `2026-12-12 04:30:18` | `9.9%` | `87.5%` | 101 | 91 | `+52.4s` |
| `2026-12-12 04:00:18` | `9.62%` | `100.0%` | 104 | 91 | `+58.0s` |
| `2026-12-12 03:30:18` | `13.27%` | `90.91%` | 113 | 96 | `+63.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T07:00:33.139000+00:00`.*
