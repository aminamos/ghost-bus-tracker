# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **BC Transit (Nanaimo)** in **Nanaimo, BC** (Nanaimo Metropolitan Area, British Columbia).
> **Transit System:** BC Transit | **Location:** Nanaimo, BC | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:55.431000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`22.22%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`85.71%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `9` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `8` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `2` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+13.4s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+10.0s` (`+0.2 min`) | Median schedule deviation |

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
| **Route 1-NAN** | 3 | 1 | 2 | **`66.67%`** | `100.0%` | `+0.3 min` |
| **Route 40-NAN** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-6.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 20-NAN** | `+2.2 min (+133.0s)` | `+2.2 min (+133s)` | 1 | `100.0%` |
| **Route 9-NAN** | `+1.6 min (+94.0s)` | `+1.6 min (+94s)` | 1 | `100.0%` |
| **Route 1-NAN** | `+0.3 min (+20.0s)` | `+0.3 min (+20s)` | 1 | `100.0%` |
| **Route 30-NAN** | `+0.0 min (+0.0s)` | `+0.0 min (+0s)` | 1 | `100.0%` |
| **Route 40-NAN** | `-0.1 min (-6.0s)` | `+0.2 min (+10s)` | 2 | `100.0%` |
| **Route 5-NAN** | `-2.4 min (-141.0s)` | `-2.4 min (-141s)` | 1 | `0.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 40-NAN** | ~30.0m | ~30.0m | **`+0.0 min`** | `99.1 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `4039810:16709663:16709982` | Route 1-NAN | `24:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `4039812:16705826:16709800` | Route 1-NAN | `23:57:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:55` | `22.22%` | `85.71%` | 9 | 8 | `+13.4s` |
| `2026-12-23 06:32:53` | `43.75%` | `88.89%` | 16 | 9 | `+12.0s` |
| `2026-12-23 06:00:47` | `46.15%` | `100.0%` | 26 | 14 | `+25.6s` |
| `2026-12-23 05:30:39` | `63.16%` | `92.86%` | 38 | 16 | `+25.0s` |
| `2026-12-23 05:02:27` | `65.22%` | `100.0%` | 47 | 16 | `+37.6s` |
| `2026-12-23 04:30:46` | `71.43%` | `100.0%` | 51 | 15 | `+46.6s` |
| `2026-12-23 04:02:17` | `69.09%` | `100.0%` | 57 | 17 | `+19.6s` |
| `2026-12-23 03:30:42` | `65.45%` | `100.0%` | 57 | 23 | `+50.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:55.431000+00:00`.*
