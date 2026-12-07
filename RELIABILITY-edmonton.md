# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-07T07:00:18.245000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`30.16%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`65.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `63` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `24` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `19` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+68.3s` (`+1.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+10.0s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 23 | 36.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 7 | 11.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 7.9% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 19 | 30.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 11 | 2 | 7 | **`63.64%`** | `0.0%` | `+5.8 min` |
| **Route 004** | 12 | 6 | 4 | **`33.33%`** | `57.14%` | `+2.4 min` |
| **Route 002** | 12 | 4 | 4 | **`33.33%`** | `85.71%` | `+2.1 min` |
| **Route 009** | 12 | 4 | 3 | **`25.0%`** | `100.0%` | `+1.0 min` |
| **Route 008** | 10 | 5 | 0 | **`0.0%`** | `33.33%` | `-71.9s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-18.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 511** | `+5.8 min (+345.0s)` | `+6.3 min (+379s)` | 2 | `0.0%` |
| **Route 004** | `+2.4 min (+144.1s)` | `+9.8 min (+587s)` | 6 | `57.14%` |
| **Route 002** | `+2.1 min (+125.9s)` | `+9.1 min (+546s)` | 4 | `85.71%` |
| **Route 055** | `+1.2 min (+74.0s)` | `+1.2 min (+74s)` | 1 | `100.0%` |
| **Route 009** | `+1.0 min (+60.6s)` | `+4.0 min (+242s)` | 4 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `85.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `89.2 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.9 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.5 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.9 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.5 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34206462` | Route 119 | `22:45:00` | `SCHEDULED` | Assigned vehicle 2230 is broadcasting off-schedule with no vehicle covering 34206462 |
| `34204204` | Route 002 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204205` | Route 002 | `25:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204208` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34205143` | Route 009 | `25:41:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204206` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204481` | Route 004 | `25:51:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34204482` | Route 004 | `26:21:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34205144` | Route 009 | `26:11:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206875` | Route 511 | `25:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206874` | Route 511 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206877` | Route 511 | `26:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206872` | Route 511 | `25:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206873` | Route 511 | `26:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34206878` | Route 511 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-07 07:00:18` | `30.16%` | `65.71%` | 63 | 24 | `+68.3s` |
| `2026-12-07 06:30:25` | `23.91%` | `68.33%` | 92 | 50 | `+12.3s` |
| `2026-12-07 06:00:22` | `21.17%` | `76.53%` | 137 | 77 | `+14.1s` |
| `2026-12-07 05:30:17` | `22.0%` | `81.51%` | 200 | 91 | `+0.2s` |
| `2026-12-07 05:00:28` | `23.51%` | `80.87%` | 251 | 107 | `+57.2s` |
| `2026-12-07 04:30:24` | `24.65%` | `79.7%` | 288 | 114 | `+61.9s` |
| `2026-12-07 04:00:18` | `27.9%` | `81.74%` | 319 | 123 | `+109.1s` |
| `2026-12-07 03:30:17` | `30.11%` | `79.06%` | 352 | 127 | `+76.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-07T07:00:18.245000+00:00`.*
