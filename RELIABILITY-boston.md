# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-10T07:00:17.779000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`96.2%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `710` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `28` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `683` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 683 | 96.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 88** | 96 | 0 | 96 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 87** | 95 | 0 | 95 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 34 | 0 | 34 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 99** | 22 | 0 | 22 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 121** | 10 | 0 | 10 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 411** | 8 | 0 | 8 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 111** | 381 | 2 | 379 | **`99.48%`** | `0.0%` | `+0.0s` |
| **Route 28** | 5 | 4 | 1 | **`20.0%`** | `0.0%` | `+0.0s` |
| **Route Green-E** | 5 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `78265818` | Route 111 | `09:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265660` | Route 111 | `06:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265564` | Route 111 | `07:28:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265807` | Route 111 | `23:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265910` | Route 111 | `22:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477303` | Route 88 | `24:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265548` | Route 111 | `05:33:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265843` | Route 111 | `21:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477263` | Route 87 | `11:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265885` | Route 111 | `07:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477286` | Route 87 | `09:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266279` | Route 106 | `13:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78477190` | Route 88 | `09:12:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78266272` | Route 106 | `11:22:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78265851` | Route 111 | `24:38:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-10 07:00:17` | `96.2%` | `0.0%` | 710 | 28 | `+0.0s` |
| `2026-12-10 06:30:17` | `87.1%` | `0.0%` | 775 | 94 | `+0.0s` |
| `2026-12-10 06:00:17` | `72.07%` | `0.0%` | 931 | 191 | `+0.0s` |
| `2026-12-10 05:30:17` | `57.18%` | `0.0%` | 1142 | 271 | `+0.0s` |
| `2026-12-10 05:00:18` | `49.81%` | `0.0%` | 1291 | 296 | `+0.0s` |
| `2026-12-10 04:30:17` | `47.46%` | `0.0%` | 1338 | 322 | `+0.0s` |
| `2026-12-10 04:00:17` | `46.52%` | `0.0%` | 1363 | 335 | `+0.0s` |
| `2026-12-10 03:30:17` | `47.93%` | `0.0%` | 1402 | 366 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-10T07:00:17.779000+00:00`.*
