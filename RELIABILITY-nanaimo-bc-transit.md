# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Nanaimo)** in **Nanaimo, BC** (Nanaimo Metropolitan Area, British Columbia).
> **Transit System:** BC Transit | **Location:** Nanaimo, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:47.607000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`22.22%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `9` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `8` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-14.3s` (`-0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 6 | 66.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 1 | 11.1% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 2 | 22.2% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 40-NAN** | 2 | 1 | 1 | **`50.0%`** | `0.0%` | `-141.0s` |
| **Route 1-NAN** | 3 | 2 | 1 | **`33.33%`** | `100.0%` | `+0.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1-NAN** | `+0.5 min (+32.5s)` | `+1.1 min (+65s)` | 2 | `100.0%` |
| **Route 20-NAN** | `+0.3 min (+17.0s)` | `+0.3 min (+17s)` | 1 | `100.0%` |
| **Route 9-NAN** | `+0.0 min (+1.0s)` | `+0.0 min (+1s)` | 1 | `100.0%` |
| **Route 30-NAN** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 5-NAN** | `-0.7 min (-42.0s)` | `-0.7 min (-42s)` | 1 | `100.0%` |
| **Route 40-NAN** | `-2.4 min (-141.0s)` | `-2.4 min (-141s)` | 1 | `0.0%` |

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
| `4039810:16709663:16709982` | Route 1-NAN | `24:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4039448:16708354:16710040` | Route 40-NAN | `23:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:47` | `22.22%` | `85.71%` | 9 | 8 | `-14.3s` |
| `2026-12-25 06:30:52` | `41.18%` | `100.0%` | 18 | 10 | `+47.0s` |
| `2026-12-25 06:00:44` | `48.0%` | `92.31%` | 27 | 14 | `+43.3s` |
| `2026-12-25 05:30:49` | `58.82%` | `100.0%` | 37 | 15 | `+28.4s` |
| `2026-12-25 05:02:34` | `68.29%` | `92.31%` | 46 | 15 | `+18.6s` |
| `2026-12-25 04:30:51` | `71.43%` | `100.0%` | 49 | 15 | `+32.4s` |
| `2026-12-25 04:00:38` | `68.42%` | `94.44%` | 57 | 18 | `+59.3s` |
| `2026-12-25 03:30:47` | `64.91%` | `85.0%` | 57 | 20 | `+45.1s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:47.607000+00:00`.*
