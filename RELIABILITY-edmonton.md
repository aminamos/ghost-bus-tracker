# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Edmonton Transit Service** in **Edmonton, AB** (Edmonton Metropolitan Region, Alberta).
> **Transit System:** ETS | **Location:** Edmonton, AB | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:18.539000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`26.32%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`79.17%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `76` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `35` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `20` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+27.7s` (`+0.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+3.0s` (`+0.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 38 | 50.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 9 | 11.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 1 | 1.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 20 | 26.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 511** | 10 | 2 | 8 | **`80.0%`** | `0.0%` | `+0.0s` |
| **Route 005** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `-148.5s` |
| **Route 002** | 13 | 8 | 4 | **`30.77%`** | `100.0%` | `+1.5 min` |
| **Route 004** | 13 | 6 | 4 | **`30.77%`** | `100.0%` | `+0.4 min` |
| **Route 009** | 12 | 5 | 3 | **`25.0%`** | `100.0%` | `+0.6 min` |
| **Route 008** | 10 | 5 | 0 | **`0.0%`** | `25.0%` | `-71.6s` |
| **Route 006** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.4 min` |
| **Route 007** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-31.5s` |
| **Route 056** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `-34.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 053** | `+10.7 min (+639.0s)` | `+10.7 min (+639s)` | 1 | `0.0%` |
| **Route A16** | `+4.3 min (+257.0s)` | `+4.3 min (+257s)` | 1 | `100.0%` |
| **Route 509B** | `+1.9 min (+113.0s)` | `+1.9 min (+113s)` | 1 | `100.0%` |
| **Route 002** | `+1.5 min (+89.5s)` | `+3.0 min (+181s)` | 8 | `100.0%` |
| **Route 722** | `+1.3 min (+80.0s)` | `+1.3 min (+80s)` | 1 | `100.0%` |
| **Route 709** | `+1.3 min (+78.0s)` | `+1.3 min (+78s)` | 1 | `100.0%` |
| **Route 009** | `+0.6 min (+33.4s)` | `+3.8 min (+228s)` | 5 | `100.0%` |
| **Route 004** | `+0.4 min (+26.9s)` | `+1.7 min (+104s)` | 6 | `100.0%` |
| **Route 006** | `+0.4 min (+25.0s)` | `+1.0 min (+62s)` | 2 | `100.0%` |

---

## ⏱️ Headway Regularity & Excess Wait Time (EWT)

> **Excess Wait Time (EWT)** quantifies how much additional time passengers wait due to bus bunching or irregular headways beyond the scheduled interval.

| Route | Nominal Headway | Observed Headway | Excess Wait Time (EWT) | Regularity Score |
| :--- | :---: | :---: | :---: | :---: |
| **Route 005** | ~20.0m | ~20.0m | **`+0.0 min`** | `93.3 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `94.5 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `95.7 / 100` |
| **Route 008** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.8 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `96.5 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.1 / 100` |
| **Route 004** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.1 / 100` |
| **Route 002** | ~30.0m | ~30.0m | **`+0.0 min`** | `97.8 / 100` |
| **Route 009** | ~30.0m | ~30.0m | **`+0.0 min`** | `98.8 / 100` |

---

## 👻 Active Ghost Trips Sample

| Trip ID | Route | Scheduled Departure | Status | Diagnosis / Reason |
| :--- | :---: | :---: | :--- | :--- |
| `34193551` | Route 005 | `24:26:00` | `SCHEDULED` | Assigned vehicle 2276 is missing from active GPS transponder fleet |
| `34194578` | Route 002 | `25:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34194581` | Route 002 | `25:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198015` | Route 009 | `26:09:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198016` | Route 009 | `26:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34194582` | Route 002 | `26:05:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34194583` | Route 002 | `26:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198014` | Route 009 | `25:39:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34193081` | Route 004 | `25:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34193083` | Route 004 | `26:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34193086` | Route 004 | `25:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34193082` | Route 004 | `26:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198727` | Route 511 | `25:36:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198722` | Route 511 | `25:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `34198728` | Route 511 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:18` | `26.32%` | `79.17%` | 76 | 35 | `+27.7s` |
| `2026-12-06 06:30:18` | `18.25%` | `73.91%` | 126 | 77 | `-5.0s` |
| `2026-12-06 06:00:18` | `17.89%` | `80.29%` | 190 | 107 | `+1.5s` |
| `2026-12-06 05:30:17` | `16.6%` | `81.35%` | 247 | 116 | `+1.0s` |
| `2026-12-06 05:00:18` | `18.28%` | `80.09%` | 279 | 122 | `+18.5s` |
| `2026-12-06 04:30:17` | `19.62%` | `79.66%` | 316 | 141 | `+31.1s` |
| `2026-12-06 04:00:18` | `19.24%` | `80.36%` | 369 | 171 | `+49.8s` |
| `2026-12-06 03:30:18` | `20.69%` | `81.94%` | 406 | 174 | `+31.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:18.539000+00:00`.*
