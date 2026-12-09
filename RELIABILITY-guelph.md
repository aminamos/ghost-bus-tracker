# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Guelph Transit** in **Guelph, ON** (City of Guelph, Ontario).
> **Transit System:** Guelph Transit | **Location:** Guelph, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-09T07:00:17.644000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`78.13%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `686` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `3` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `536` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 0 | 0.0% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 536 | 78.1% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 144 | 21.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 3016** | 103 | 0 | 103 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3015** | 98 | 0 | 98 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3001** | 76 | 0 | 76 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3006** | 66 | 0 | 66 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2992** | 50 | 0 | 50 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2994** | 49 | 0 | 49 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3009** | 39 | 0 | 39 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 2998** | 38 | 0 | 38 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3019** | 9 | 0 | 9 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route 3002** | 5 | 0 | 5 | **`100.0%`** | `0.0%` | `+0.0s` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| *All active tracked routes currently operating within nominal bounds* | - | - | - | - |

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
| `485441` | Route 3019 | `26:46:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485436` | Route 3019 | `26:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `485439` | Route 3019 | `26:06:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486174` | Route 3016 | `19:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486183` | Route 3016 | `21:30:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486089` | Route 3016 | `05:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486098` | Route 3016 | `07:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486107` | Route 3016 | `08:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486116` | Route 3016 | `10:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486125` | Route 3016 | `11:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486134` | Route 3016 | `13:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486143` | Route 3016 | `14:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486153` | Route 3016 | `16:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486162` | Route 3016 | `17:55:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `486171` | Route 3016 | `19:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-09 07:00:17` | `78.13%` | `0.0%` | 686 | 3 | `+0.0s` |
| `2026-12-09 06:30:18` | `78.05%` | `0.0%` | 688 | 2 | `+0.0s` |
| `2026-12-09 06:00:17` | `77.78%` | `0.0%` | 693 | 3 | `+0.0s` |
| `2026-12-09 05:30:18` | `73.35%` | `0.0%` | 728 | 30 | `+0.0s` |
| `2026-12-09 05:00:17` | `18.67%` | `0.0%` | 75 | 31 | `+0.0s` |
| `2026-12-09 04:30:18` | `27.27%` | `0.0%` | 88 | 31 | `+0.0s` |
| `2026-12-09 04:00:18` | `31.37%` | `0.0%` | 102 | 32 | `+0.0s` |
| `2026-12-09 03:30:18` | `35.96%` | `0.0%` | 114 | 32 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-09T07:00:17.644000+00:00`.*
