# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Massachusetts Bay Transportation Authority** in **Boston, MA** (Greater Boston, Massachusetts).
> **Transit System:** MBTA | **Location:** Boston, MA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-11T07:00:17.426000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`97.56%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `820` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `24` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `800` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 800 | 97.6% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 88** | 96 | 0 | 96 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 87** | 95 | 0 | 95 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 211** | 45 | 0 | 45 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 11** | 42 | 0 | 42 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 112** | 37 | 0 | 37 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 106** | 34 | 0 | 34 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 80** | 27 | 0 | 27 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 99** | 22 | 0 | 22 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 121** | 10 | 0 | 10 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 217** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |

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
| `78977264` | Route 11 | `06:18:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78514220` | Route 87 | `08:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262351` | Route 111 | `04:42:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262666` | Route 111 | `07:59:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78514095` | Route 87 | `17:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78977277` | Route 11 | `11:40:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262635` | Route 111 | `24:48:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262373` | Route 111 | `10:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78512790` | Route 80 | `13:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262360` | Route 111 | `08:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78514258` | Route 87 | `19:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262516` | Route 111 | `13:44:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262404` | Route 111 | `06:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262440` | Route 111 | `07:43:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `78262523` | Route 111 | `19:50:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-11 07:00:17` | `97.56%` | `0.0%` | 820 | 24 | `+0.0s` |
| `2026-12-11 06:30:17` | `88.59%` | `0.0%` | 903 | 95 | `+0.0s` |
| `2026-12-11 06:00:17` | `75.47%` | `0.0%` | 1056 | 194 | `+0.0s` |
| `2026-12-11 05:30:18` | `61.54%` | `0.0%` | 1269 | 274 | `+0.0s` |
| `2026-12-11 05:00:17` | `53.96%` | `0.0%` | 1425 | 299 | `+0.0s` |
| `2026-12-11 04:30:18` | `52.27%` | `0.0%` | 1456 | 322 | `+0.0s` |
| `2026-12-11 04:00:17` | `50.86%` | `0.0%` | 1504 | 339 | `+0.0s` |
| `2026-12-11 03:30:17` | `53.19%` | `0.0%` | 1521 | 358 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-11T07:00:17.426000+00:00`.*
