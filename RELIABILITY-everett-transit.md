# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Everett Transit** in **Everett, WA** (Everett Metropolitan Area, Washington).
> **Transit System:** Everett Transit | **Location:** Everett, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-25T07:00:44.529000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`50.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`71.43%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `14` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `7` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `7` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `-33.4s` (`-0.6 min`) | Average delay across all active tracked runs |
| **Median Delay** | `-33.0s` (`-0.6 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 5 | 35.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 2 | 14.3% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 7 | 50.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 14 | 7 | 7 | **`50.0%`** | `71.43%` | `-33.4s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | `-0.6 min (-33.4s)` | `+1.3 min (+76s)` | 7 | `71.43%` |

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
| `112400` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112458` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112687` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112688` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112721` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112954` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `112985` | Route UNKNOWN | `N/A` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-25 07:00:44` | `50.0%` | `71.43%` | 14 | 7 | `-33.4s` |
| `2026-12-25 06:30:50` | `0.0%` | `80.0%` | 5 | 5 | `+44.6s` |
| `2026-12-25 06:00:42` | `60.71%` | `81.82%` | 28 | 13 | `+6.7s` |
| `2026-12-25 05:30:43` | `50.0%` | `71.43%` | 14 | 7 | `-33.4s` |
| `2026-12-25 05:01:36` | `55.56%` | `75.0%` | 18 | 9 | `-7.8s` |
| `2026-12-25 04:30:36` | `60.71%` | `81.82%` | 28 | 13 | `+6.7s` |
| `2026-12-25 04:00:36` | `67.19%` | `85.71%` | 64 | 26 | `-24.0s` |
| `2026-12-25 03:30:44` | `67.19%` | `85.71%` | 64 | 26 | `-24.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-25T07:00:44.529000+00:00`.*
