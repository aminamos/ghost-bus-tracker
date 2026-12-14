# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-14T07:00:49.479000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`19.05%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`81.82%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `642` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `201` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `8` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+57.0s` (`+0.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-6.0s` (`-0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 9 | 1.4% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 0.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 8 | 1.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 15** | 130 | 1 | 1 | **`100.0%`** | `100.0%` | `+4.3 min` |
| **Route 11** | 40 | 0 | 1 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 14** | 149 | 2 | 4 | **`50.0%`** | `100.0%` | `+4.8 min` |
| **Route 3** | 71 | 1 | 1 | **`33.33%`** | `0.0%` | `N/A` |
| **Route 26** | 70 | 2 | 1 | **`25.0%`** | `0.0%` | `N/A` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.7 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `-27.0s` |
| **Route 28** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `-15.0s` |
| **Route 22** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 10** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `-116.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 14** | `+4.8 min (+285.0s)` | `+4.8 min (+285s)` | 2 | `100.0%` |
| **Route 15** | `+4.3 min (+259.0s)` | `+4.3 min (+259s)` | 1 | `100.0%` |
| **Route 41** | `+1.7 min (+104.0s)` | `+2.6 min (+156s)` | 2 | `100.0%` |
| **Route 6** | `+1.1 min (+68.5s)` | `+2.4 min (+143s)` | 3 | `100.0%` |
| **Route 28** | `-0.2 min (-15.0s)` | `-0.2 min (-15s)` | 1 | `100.0%` |
| **Route 1** | `-0.5 min (-27.0s)` | `-0.5 min (-27s)` | 1 | `100.0%` |
| **Route 51** | `-0.7 min (-39.0s)` | `-0.7 min (-39s)` | 1 | `100.0%` |
| **Route 19** | `-1.1 min (-65.0s)` | `-1.1 min (-65s)` | 2 | `0.0%` |
| **Route 10** | `-1.9 min (-116.0s)` | `-1.9 min (-116s)` | 2 | `0.0%` |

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
| `19237358` | Route 14 | `26:23:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19232802` | Route 3 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234504` | Route 11 | `04:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234587` | Route 14 | `03:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234589` | Route 14 | `03:54:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19234588` | Route 14 | `03:19:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19233578` | Route 15 | `04:00:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19479640` | Route 26 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-14 07:00:49` | `19.05%` | `81.82%` | 642 | 201 | `+57.0s` |
| `2026-12-14 06:31:04` | `15.69%` | `87.5%` | 654 | 191 | `+117.1s` |
| `2026-12-14 06:00:49` | `11.43%` | `85.71%` | 678 | 202 | `+110.6s` |
| `2026-12-14 05:30:38` | `11.58%` | `83.02%` | 703 | 179 | `+794.7s` |
| `2026-12-14 05:01:03` | `7.5%` | `81.25%` | 126 | 193 | `+814.6s` |
| `2026-12-14 04:31:03` | `9.27%` | `80.95%` | 156 | 189 | `+292.0s` |
| `2026-12-14 04:00:34` | `9.77%` | `75.38%` | 185 | 210 | `+396.2s` |
| `2026-12-14 03:30:49` | `10.99%` | `65.88%` | 203 | 192 | `+882.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-14T07:00:49.479000+00:00`.*
