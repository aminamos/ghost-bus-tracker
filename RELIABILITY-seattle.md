# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **King County Metro / Sound Transit** in **Seattle, WA** (Central Puget Sound Region, Washington).
> **Transit System:** Sound Transit & KCM | **Location:** Seattle, WA | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-11-29T07:00:17.443000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`17.74%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `62` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `50` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `11` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 11 | 17.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route UNKNOWN** | 19 | 10 | 9 | **`47.37%`** | `0.0%` | `+0.0s` |
| **Route 100232** | 3 | 2 | 1 | **`33.33%`** | `0.0%` | `+0.0s` |
| **Route 2LINE** | 12 | 12 | 1 | **`8.33%`** | `0.0%` | `+0.0s` |
| **Route 594** | 5 | 7 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 574** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100236** | 2 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100451** | 3 | 2 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 100479** | 13 | 13 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |
| **Route 560** | 2 | 3 | 0 | **`0.0%`** | `0.0%` | `+0.0s` |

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
| `704070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41516 is broadcasting off-schedule with no vehicle covering 704070 |
| `2456070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 41507 is broadcasting off-schedule with no vehicle covering 2456070 |
| `4694070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9736 is broadcasting off-schedule with no vehicle covering 4694070 |
| `881889731` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298480 is missing from active GPS transponder fleet |
| `881890391` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298481 is missing from active GPS transponder fleet |
| `881889721` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298477 is missing from active GPS transponder fleet |
| `851767961` | Route 100232 | `N/A` | `SCHEDULED` | Assigned vehicle 8298437 is missing from active GPS transponder fleet |
| `851768151` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298437 is missing from active GPS transponder fleet |
| `851768101` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 8298436 is missing from active GPS transponder fleet |
| `2018070` | Route UNKNOWN | `N/A` | `SCHEDULED` | Assigned vehicle 9124 is broadcasting off-schedule with no vehicle covering 2018070 |
| `LLR_2026-10-03_20260903_Link_Fall26PHActive_Saturday_2LINE_3002` | Route 2LINE | `04:32:30` | `DUPLICATED` | Assigned vehicle 870.166206 is broadcasting off-schedule with no vehicle covering LLR_2026-10-03_20260903_Link_Fall26PHActive_Saturday_2LINE_3002 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-11-29 07:00:17` | `17.74%` | `0.0%` | 62 | 50 | `+0.0s` |
| `2026-11-29 06:00:17` | `18.07%` | `0.0%` | 83 | 63 | `+0.0s` |
| `2026-11-29 05:30:17` | `12.94%` | `0.0%` | 85 | 63 | `+0.0s` |
| `2026-11-29 04:00:17` | `13.19%` | `0.0%` | 91 | 77 | `+0.0s` |
| `2026-11-29 03:30:17` | `17.48%` | `0.0%` | 103 | 80 | `+0.0s` |
| `2026-11-29 02:00:17` | `20.35%` | `0.0%` | 113 | 87 | `+0.0s` |
| `2026-11-29 01:30:17` | `19.13%` | `0.0%` | 115 | 82 | `+0.0s` |
| `2026-11-29 00:30:17` | `19.83%` | `0.0%` | 121 | 82 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-11-29T07:00:17.443000+00:00`.*
