# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-25T07:00:25.202000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`11.84%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`72.73%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `76` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `44` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `9` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-2.9s` (`-0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+1.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 40 | 52.6% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 13 | 17.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.3% |
| 🔴 **Severe Delay** | Over 15m late | 1 | 1.3% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 9 | 11.8% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 7 | 2 | 4 | **`57.14%`** | `0.0%` | `N/A` |
| **Route 004** | 16 | 8 | 3 | **`18.75%`** | `88.89%` | `+2.8 min` |
| **Route 002** | 15 | 7 | 2 | **`13.33%`** | `90.91%` | `+1.3 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `-119.0s` |
| **Route 008** | 11 | 8 | 0 | **`0.0%`** | `60.0%` | `-47.1s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `50.0%` | `-116.8s` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |
| **Route 009** | 8 | 7 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-74.5s` |
| **Route 721** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | `+2.8 min (+170.3s)` | `+16.6 min (+997s)` | 8 | `88.89%` |
| **Route 002** | `+1.3 min (+77.3s)` | `+5.0 min (+303s)` | 7 | `90.91%` |
| **Route 055** | `+0.9 min (+53.0s)` | `+0.9 min (+53s)` | 1 | `100.0%` |
| **Route 903** | `+0.6 min (+35.5s)` | `+1.6 min (+97s)` | 2 | `100.0%` |
| **Route 009** | `+0.3 min (+20.9s)` | `+1.0 min (+59s)` | 7 | `100.0%` |
| **Route 721** | `+0.2 min (+9.5s)` | `+0.3 min (+18s)` | 2 | `100.0%` |
| **Route 918A** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 008** | `-0.8 min (-47.1s)` | `+0.3 min (+17s)` | 8 | `60.0%` |
| **Route 056** | `-1.2 min (-74.5s)` | `-0.5 min (-27s)` | 2 | `50.0%` |
| **Route 509A** | `-1.9 min (-114.0s)` | `-1.9 min (-114s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `78.5 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `87.8 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.4 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.1 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.9 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.3 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.5 / 100` |
| **Route 009** | ~29.0m | ~29.0m | **`+0.0 min`** | `98.9 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `33745063` | Route 004 | `24:53:00` | `SCHEDULED` | Assigned vehicle 3426 is broadcasting off-schedule with no vehicle covering 33745063 |
| `33745160` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768526` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768524` | Route 511 | `25:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642317` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33745159` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768527` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768525` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642318` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:25` | `11.84%` | `72.73%` | 76 | 44 | `-2.9s` |
| `2026-12-25 06:30:19` | `7.08%` | `77.78%` | 116 | 75 | `+19.2s` |
| `2026-12-25 06:00:19` | `6.08%` | `81.65%` | 187 | 115 | `+36.8s` |
| `2026-12-25 05:30:21` | `6.06%` | `87.68%` | 241 | 119 | `+25.9s` |
| `2026-12-25 05:00:35` | `6.77%` | `85.66%` | 278 | 133 | `+40.3s` |
| `2026-12-25 04:30:19` | `7.85%` | `85.11%` | 307 | 146 | `+25.0s` |
| `2026-12-25 04:00:19` | `7.4%` | `78.35%` | 413 | 231 | `+14.9s` |
| `2026-12-25 03:30:19` | `6.8%` | `77.6%` | 510 | 261 | `+0.9s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:25.202000+00:00`.*
