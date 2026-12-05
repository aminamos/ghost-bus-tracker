# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Hamilton Street Railway** in **Hamilton, ON** (City of Hamilton, Ontario).
> **Transit System:** HSR | **Location:** Hamilton, ON | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-05T07:00:19.983000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`92.37%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`100.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `131` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `11` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `121` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+0.0s` (`+0.0 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+0.0s` (`+0.0 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 1 | 0.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 121 | 92.4% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 5782** | 51 | 1 | 50 | **`98.04%`** | `100.0%` | `+0.0s` |
| **Route 5783** | 73 | 2 | 71 | **`97.26%`** | `0.0%` | `+0.0s` |
| **Route 5808** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `2190646` | Route 5783 | `21:56:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190613` | Route 5783 | `14:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190631` | Route 5783 | `18:27:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190595` | Route 5783 | `11:13:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190562` | Route 5783 | `04:47:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190577` | Route 5783 | `07:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190583` | Route 5783 | `08:49:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190601` | Route 5783 | `12:25:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190507` | Route 5783 | `14:02:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190619` | Route 5783 | `16:01:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190634` | Route 5783 | `19:08:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190607` | Route 5783 | `13:37:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190513` | Route 5783 | `15:14:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190625` | Route 5783 | `17:15:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |
| `2190640` | Route 5783 | `20:24:00` | `SCHEDULED` | No vehicle assigned and no active GPS broadcast |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-05 07:00:19` | `92.37%` | `100.0%` | 131 | 11 | `+0.0s` |
| `2026-12-05 06:30:23` | `71.35%` | `100.0%` | 171 | 50 | `-1.0s` |
| `2026-12-05 06:00:18` | `60.8%` | `100.0%` | 199 | 77 | `+7.0s` |
| `2026-12-05 05:30:18` | `59.81%` | `50.0%` | 209 | 86 | `+184.5s` |
| `2026-12-05 04:30:17` | `3.16%` | `100.0%` | 95 | 92 | `+25.0s` |
| `2026-12-05 04:00:19` | `3.12%` | `100.0%` | 96 | 93 | `+58.0s` |
| `2026-12-05 03:30:18` | `3.0%` | `66.67%` | 100 | 97 | `+305.0s` |
| `2026-12-05 03:00:17` | `4.46%` | `100.0%` | 112 | 108 | `+141.3s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-05T07:00:19.983000+00:00`.*
