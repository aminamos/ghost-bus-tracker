# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🟡 **ELEVATED GHOSTS** | **Last Scan:** `2026-12-25T07:00:40.317000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`14.63%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`83.33%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `259` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `165` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `6` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+9.9s` (`+0.2 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+34.5s` (`+0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 10 | 3.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 0.8% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 6 | 2.3% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3** | 92 | 1 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 26** | 47 | 2 | 2 | **`40.0%`** | `0.0%` | `N/A` |
| **Route 25** | 39 | 2 | 1 | **`25.0%`** | `0.0%` | `N/A` |
| **Route 40** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `0.0%` | `-73.0s` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 14** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 41** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.2 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+0.7 min` |
| **Route 10** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `-118.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 28** | `+1.6 min (+94.0s)` | `+1.6 min (+94s)` | 1 | `100.0%` |
| **Route 14** | `+1.3 min (+77.0s)` | `+1.3 min (+77s)` | 2 | `100.0%` |
| **Route 1** | `+0.7 min (+44.0s)` | `+0.7 min (+44s)` | 1 | `100.0%` |
| **Route 40** | `+0.7 min (+42.0s)` | `+0.7 min (+42s)` | 2 | `100.0%` |
| **Route 15** | `+0.6 min (+35.0s)` | `+0.6 min (+35s)` | 1 | `100.0%` |
| **Route 6** | `+0.3 min (+19.5s)` | `+0.6 min (+34s)` | 3 | `100.0%` |
| **Route 41** | `+0.2 min (+10.0s)` | `+0.8 min (+46s)` | 2 | `100.0%` |
| **Route 51** | `-0.7 min (-41.0s)` | `-0.7 min (-41s)` | 1 | `100.0%` |
| **Route 19** | `-1.2 min (-73.0s)` | `-1.2 min (-73s)` | 2 | `0.0%` |
| **Route 10** | `-2.0 min (-118.0s)` | `-2.0 min (-118s)` | 2 | `0.0%` |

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
| `19421301` | Route 26 | `26:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19496423` | Route 3 | `02:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19496424` | Route 3 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19496425` | Route 3 | `03:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19497282` | Route 25 | `03:20:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19497352` | Route 26 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:40` | `14.63%` | `83.33%` | 259 | 165 | `+9.9s` |
| `2026-12-25 06:30:34` | `12.5%` | `93.1%` | 275 | 160 | `+80.9s` |
| `2026-12-25 06:00:34` | `6.58%` | `80.0%` | 299 | 168 | `+6294.8s` |
| `2026-12-25 05:30:36` | `6.8%` | `90.0%` | 325 | 179 | `+163.7s` |
| `2026-12-25 05:00:49` | `5.51%` | `85.96%` | 131 | 194 | `+145.3s` |
| `2026-12-25 04:30:33` | `7.69%` | `87.5%` | 161 | 200 | `+86.5s` |
| `2026-12-25 04:00:34` | `6.49%` | `92.54%` | 192 | 196 | `+92.4s` |
| `2026-12-25 03:30:35` | `6.93%` | `84.88%` | 211 | 184 | `+107.5s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:40.317000+00:00`.*
