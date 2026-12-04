# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Central Florida Regional Transportation Authority** in **Orlando, FL** (Orlando Metropolitan Area, Florida).
> **Transit System:** LYNX | **Location:** Orlando, FL | **Status:** 🟢 **HEALTHY** | **Last Scan:** `2026-12-04T06:00:17.556000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`0.0%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`46.67%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `16` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `14` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `0` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+355.5s` (`+5.9 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+325.0s` (`+5.4 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 7 | 43.8% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 0 | 0.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 8 | 50.0% |
| 🔴 **Severe Delay** | Over 15m late | 0 | 0.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 0 | 0.0% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 1 | 6.2% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 17567** | 5 | 4 | 0 | **`0.0%`** | `40.0%` | `+4.4 min` |
| **Route 17585** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |
| **Route 17604** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+3.0 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 17608** | `+13.4 min (+802.0s)` | `+13.4 min (+802s)` | 1 | `0.0%` |
| **Route 17591** | `+11.7 min (+703.0s)` | `+11.7 min (+703s)` | 1 | `0.0%` |
| **Route 17614** | `+10.3 min (+618.0s)` | `+10.3 min (+618s)` | 1 | `0.0%` |
| **Route 17579** | `+10.2 min (+615.0s)` | `+10.2 min (+615s)` | 1 | `0.0%` |
| **Route 17600** | `+8.2 min (+493.0s)` | `+8.2 min (+493s)` | 1 | `0.0%` |
| **Route 17567** | `+4.4 min (+263.4s)` | `+6.3 min (+380s)` | 4 | `40.0%` |
| **Route 17585** | `+3.0 min (+179.5s)` | `+4.4 min (+266s)` | 2 | `100.0%` |
| **Route 17604** | `+3.0 min (+179.5s)` | `+3.0 min (+182s)` | 2 | `100.0%` |
| **Route 17574** | `+1.1 min (+66.0s)` | `+1.1 min (+66s)` | 1 | `100.0%` |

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
| `2026-12-04 06:00:17` | `0.0%` | `46.67%` | 16 | 14 | `+355.5s` |
| `2026-12-04 05:00:17` | `0.0%` | `74.07%` | 54 | 42 | `+208.2s` |
| `2026-12-04 04:30:17` | `0.0%` | `72.73%` | 88 | 56 | `+216.1s` |
| `2026-12-04 04:00:17` | `0.0%` | `82.4%` | 125 | 72 | `+173.6s` |
| `2026-12-04 03:00:17` | `0.0%` | `86.4%` | 229 | 102 | `+135.3s` |
| `2026-12-04 01:00:17` | `1.71%` | `79.91%` | 468 | 154 | `+209.9s` |
| `2026-12-04 00:30:18` | `0.54%` | `80.47%` | 553 | 174 | `+241.2s` |
| `2026-12-04 00:00:18` | `1.14%` | `77.19%` | 612 | 189 | `+280.4s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-04T06:00:17.556000+00:00`.*
