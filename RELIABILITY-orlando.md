# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Central Florida Regional Transportation Authority** in **Orlando, FL** (Orlando Metropolitan Area, Florida).
> **Transit System:** LYNX | **Location:** Orlando, FL | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-08T06:00:18.001000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`66.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `15` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `14` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+272.0s` (`+4.5 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+150.0s` (`+2.5 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 10 | 66.7% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 5 | 33.3% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17567** | 4 | 3 | 0 | **`0.0%`** | `50.0%` | `+5.5 min` |
| **Route 17585** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.8 min` |
| **Route 17604** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+1.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17602** | `+11.0 min (+661.0s)` | `+11.0 min (+661s)` | 1 | `0.0%` |
| **Route 17577** | `+10.7 min (+641.0s)` | `+10.7 min (+641s)` | 1 | `0.0%` |
| **Route 17574** | `+8.6 min (+513.0s)` | `+8.6 min (+513s)` | 1 | `0.0%` |
| **Route 17567** | `+5.5 min (+332.5s)` | `+9.9 min (+596s)` | 3 | `50.0%` |
| **Route 17600** | `+3.8 min (+230.0s)` | `+3.8 min (+230s)` | 1 | `100.0%` |
| **Route 17579** | `+2.9 min (+175.0s)` | `+2.9 min (+175s)` | 1 | `100.0%` |
| **Route 17608** | `+2.5 min (+150.0s)` | `+2.5 min (+150s)` | 1 | `100.0%` |
| **Route 17598** | `+1.8 min (+105.0s)` | `+1.8 min (+105s)` | 1 | `100.0%` |
| **Route 17604** | `+1.5 min (+90.0s)` | `+2.2 min (+132s)` | 2 | `100.0%` |
| **Route 17585** | `+0.8 min (+47.5s)` | `+1.4 min (+81s)` | 2 | `100.0%` |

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
| *Zero ghost trips detected! All scheduled runs have verified GPS transponders.* | - | - | - | - |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-08 06:00:18` | `0.0%` | `66.67%` | 15 | 14 | `+272.0s` |
| `2026-12-08 04:00:17` | `0.78%` | `80.31%` | 128 | 72 | `+185.7s` |
| `2026-12-08 03:00:18` | `0.9%` | `86.82%` | 222 | 100 | `+147.1s` |
| `2026-12-08 02:00:17` | `0.29%` | `88.39%` | 339 | 124 | `+132.4s` |
| `2026-12-08 01:30:17` | `0.0%` | `88.28%` | 403 | 134 | `+135.4s` |
| `2026-12-08 00:00:17` | `1.13%` | `80.95%` | 619 | 190 | `+230.0s` |
| `2026-12-07 23:00:17` | `0.67%` | `79.46%` | 746 | 215 | `+216.4s` |
| `2026-12-07 22:00:17` | `4.18%` | `85.04%` | 837 | 207 | `+154.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-08T06:00:18.001000+00:00`.*
