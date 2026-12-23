# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Greater Cleveland Regional Transit Authority** in **Cleveland, OH** (Cleveland Metropolitan Area, Ohio).
> **Transit System:** GCRTA | **Location:** Cleveland, OH | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-23T07:00:35.628000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`16.28%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`87.5%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `360` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `162` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `7` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+127.4s` (`+2.1 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+138.0s` (`+2.3 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 14 | 3.9% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 2 | 0.6% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 7 | 1.9% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 9** | 38 | 0 | 1 | **`100.0%`** | `0.0%` | `N/A` |
| **Route 3** | 140 | 1 | 3 | **`60.0%`** | `0.0%` | `N/A` |
| **Route 26** | 71 | 2 | 2 | **`40.0%`** | `100.0%` | `+3.5 min` |
| **Route 25** | 41 | 2 | 1 | **`25.0%`** | `0.0%` | `N/A` |
| **Route 19** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.3 min` |
| **Route 28** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+3.4 min` |
| **Route 22** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `N/A` |
| **Route 48** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+2.7 min` |
| **Route 14** | 4 | 2 | 0 | **`0.0%`** | `50.0%` | `+4.0 min` |
| **Route 1** | 2 | 1 | 0 | **`0.0%`** | `50.0%` | `+4.6 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 1** | `+4.6 min (+278.0s)` | `+6.4 min (+383s)` | 1 | `50.0%` |
| **Route 14** | `+4.0 min (+242.5s)` | `+5.1 min (+307s)` | 2 | `50.0%` |
| **Route 26** | `+3.5 min (+208.0s)` | `+3.5 min (+208s)` | 2 | `100.0%` |
| **Route 28** | `+3.4 min (+204.0s)` | `+3.4 min (+204s)` | 1 | `100.0%` |
| **Route 48** | `+2.7 min (+161.0s)` | `+2.7 min (+161s)` | 2 | `100.0%` |
| **Route 15** | `+2.3 min (+140.0s)` | `+2.3 min (+140s)` | 1 | `100.0%` |
| **Route 51** | `+2.3 min (+136.0s)` | `+2.3 min (+136s)` | 1 | `100.0%` |
| **Route 19** | `+1.3 min (+79.0s)` | `+1.3 min (+79s)` | 2 | `100.0%` |
| **Route 6** | `+0.8 min (+46.0s)` | `+2.1 min (+127s)` | 3 | `100.0%` |
| **Route 41** | `+0.4 min (+23.5s)` | `+1.4 min (+87s)` | 3 | `100.0%` |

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
| `19491706` | Route 3 | `02:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19491707` | Route 3 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19491708` | Route 3 | `03:35:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19492924` | Route 9 | `03:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19420781` | Route 26 | `03:10:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `19420796` | Route 25 | `03:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-23 07:00:35` | `16.28%` | `87.5%` | 360 | 162 | `+127.4s` |
| `2026-12-23 06:31:04` | `12.5%` | `96.55%` | 375 | 171 | `+126.4s` |
| `2026-12-23 06:00:36` | `8.45%` | `72.41%` | 395 | 180 | `+130.6s` |
| `2026-12-23 05:30:34` | `7.29%` | `82.46%` | 418 | 190 | `+138.0s` |
| `2026-12-23 05:01:03` | `4.76%` | `81.03%` | 130 | 213 | `+203.2s` |
| `2026-12-23 04:30:34` | `7.79%` | `86.11%` | 159 | 218 | `+133.0s` |
| `2026-12-23 04:00:49` | `6.15%` | `81.16%` | 186 | 213 | `+154.9s` |
| `2026-12-23 03:30:35` | `7.5%` | `78.72%` | 210 | 191 | `+284.6s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-23T07:00:35.628000+00:00`.*
