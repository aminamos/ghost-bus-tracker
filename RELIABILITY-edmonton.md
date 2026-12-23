# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-23T07:00:20.555000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`13.7%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`86.96%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `73` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `41` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `10` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+46.0s` (`+0.8 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+11.5s` (`+0.2 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 40 | 54.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 4 | 5.5% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 2.7% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 10 | 13.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 8 | 2 | 3 | **`37.5%`** | `0.0%` | `N/A` |
| **Route 002** | 14 | 6 | 4 | **`28.57%`** | `66.67%` | `+4.4 min` |
| **Route 004** | 15 | 7 | 3 | **`20.0%`** | `100.0%` | `+0.8 min` |
| **Route 008** | 11 | 8 | 0 | **`0.0%`** | `90.0%` | `+0.0 min` |
| **Route 901** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-19.5s` |
| **Route 005** | 4 | 4 | 0 | **`0.0%`** | `75.0%` | `-42.2s` |
| **Route 721** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.4 min` |
| **Route 903** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-1.5s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-25.5s` |
| **Route 009** | 9 | 8 | 0 | **`0.0%`** | `100.0%` | `+0.6 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 002** | `+4.4 min (+265.3s)` | `+10.8 min (+651s)` | 6 | `66.67%` |
| **Route 721** | `+2.4 min (+144.5s)` | `+3.0 min (+183s)` | 2 | `100.0%` |
| **Route 004** | `+0.8 min (+49.9s)` | `+2.8 min (+168s)` | 7 | `100.0%` |
| **Route 009** | `+0.6 min (+38.9s)` | `+2.7 min (+161s)` | 8 | `100.0%` |
| **Route 008** | `+0.0 min (+2.7s)` | `+4.4 min (+263s)` | 8 | `90.0%` |
| **Route 903** | `-0.0 min (-1.5s)` | `+0.2 min (+10s)` | 2 | `100.0%` |
| **Route 918A** | `-0.1 min (-6.0s)` | `-0.1 min (-6s)` | 1 | `100.0%` |
| **Route 901** | `-0.3 min (-19.5s)` | `+2.7 min (+161s)` | 2 | `50.0%` |
| **Route 056** | `-0.4 min (-25.5s)` | `-0.4 min (-23s)` | 2 | `100.0%` |
| **Route 007** | `-0.6 min (-33.0s)` | `-0.6 min (-33s)` | 1 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `86.1 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `93.0 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.6 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `96.2 / 100` |
| **Route 721** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.9 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.8 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.0 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.9 / 100` |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `98.2 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.3 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `33745063` | Route 004 | `24:53:00` | `SCHEDULED` | Assigned vehicle 3387 is broadcasting off-schedule with no vehicle covering 33745063 |
| `33745160` | Route 004 | `26:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768526` | Route 511 | `26:07:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642315` | Route 002 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642315` | Route 002 | `25:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642318` | Route 002 | `26:34:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768527` | Route 511 | `26:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33768525` | Route 511 | `25:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33745159` | Route 004 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `33642317` | Route 002 | `26:04:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:20` | `13.7%` | `86.96%` | 73 | 41 | `+46.0s` |
| `2026-12-23 06:30:48` | `11.3%` | `79.57%` | 120 | 76 | `+48.9s` |
| `2026-12-23 06:00:20` | `7.26%` | `84.42%` | 187 | 110 | `+59.1s` |
| `2026-12-23 05:30:19` | `7.52%` | `88.78%` | 238 | 116 | `+60.2s` |
| `2026-12-23 05:00:49` | `7.66%` | `84.98%` | 276 | 131 | `+74.1s` |
| `2026-12-23 04:30:19` | `8.59%` | `88.03%` | 306 | 143 | `+55.0s` |
| `2026-12-23 04:00:34` | `9.18%` | `84.75%` | 414 | 229 | `+41.0s` |
| `2026-12-23 03:30:20` | `7.41%` | `83.03%` | 514 | 262 | `+70.8s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:20.555000+00:00`.*
