# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Champaign-Urbana Mass Transit District** in **Champaign–Urbana, IL** (Champaign County, Illinois).
> **Transit System:** MTD | **Location:** Champaign–Urbana, IL | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-06T07:00:17.529000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`45.65%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`0.0%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `46` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `15` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `21` | Disappeared or unassigned scheduled runs |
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
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 21 | 45.7% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route GREEN LATE NIGHT SATURDAY** | 7 | 2 | 7 | **`100.0%`** | `0.0%` | `+0.0s` |
| **Route TEAL LATE NIGHT SATURDAY** | 8 | 2 | 4 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route YELLOW LATE NIGHT SATURDAY** | 6 | 2 | 3 | **`50.0%`** | `0.0%` | `+0.0s` |
| **Route SILVER EVENING SATURDAY** | 7 | 2 | 3 | **`42.86%`** | `0.0%` | `+0.0s` |
| **Route ILLINI EVENING SATURDAY** | 18 | 7 | 4 | **`22.22%`** | `0.0%` | `+0.0s` |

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
| `3923__SV1_UISA` | Route SILVER EVENING SATURDAY | `01:45:00` | `SCHEDULED` | Assigned vehicle 1716 is broadcasting off-schedule with no vehicle covering 3923__SV1_UISA |
| `4179__GN2_UISA` | Route GREEN LATE NIGHT SATURDAY | `01:03:00` | `SCHEDULED` | Assigned vehicle 1734 is broadcasting off-schedule with no vehicle covering 4179__GN2_UISA |
| `4177__GN3_UISA` | Route GREEN LATE NIGHT SATURDAY | `01:23:00` | `SCHEDULED` | Assigned vehicle 2642 is broadcasting off-schedule with no vehicle covering 4177__GN3_UISA |
| `3592__I3UISA` | Route ILLINI EVENING SATURDAY | `01:05:00` | `SCHEDULED` | Assigned vehicle 2364 is broadcasting off-schedule with no vehicle covering 3592__I3UISA |
| `3724__T1_UISA` | Route TEAL LATE NIGHT SATURDAY | `01:15:00` | `SCHEDULED` | Assigned vehicle 1610 is broadcasting off-schedule with no vehicle covering 3724__T1_UISA |
| `3930__SV1_UISA` | Route SILVER EVENING SATURDAY | `01:05:00` | `SCHEDULED` | Assigned vehicle 1716 is broadcasting off-schedule with no vehicle covering 3930__SV1_UISA |
| `4078__Y2_UI_SA` | Route YELLOW LATE NIGHT SATURDAY | `01:00:00` | `SCHEDULED` | Assigned vehicle 1350 is broadcasting off-schedule with no vehicle covering 4078__Y2_UI_SA |
| `3543__I7_UISA` | Route ILLINI EVENING SATURDAY | `01:00:00` | `SCHEDULED` | Assigned vehicle 2104 is broadcasting off-schedule with no vehicle covering 3543__I7_UISA |
| `4185__GN2_UISA` | Route GREEN LATE NIGHT SATURDAY | `01:20:00` | `SCHEDULED` | Assigned vehicle 1734 is broadcasting off-schedule with no vehicle covering 4185__GN2_UISA |
| `3736__T1_UISA` | Route TEAL LATE NIGHT SATURDAY | `00:56:00` | `SCHEDULED` | Assigned vehicle 1610 is broadcasting off-schedule with no vehicle covering 3736__T1_UISA |
| `4169__GN2_UISA` | Route GREEN LATE NIGHT SATURDAY | `01:43:00` | `SCHEDULED` | Assigned vehicle 1734 is broadcasting off-schedule with no vehicle covering 4169__GN2_UISA |
| `4191__GN2_UISA` | Route GREEN LATE NIGHT SATURDAY | `02:00:00` | `SCHEDULED` | Assigned vehicle 1734 is broadcasting off-schedule with no vehicle covering 4191__GN2_UISA |
| `3727__T1_UISA` | Route TEAL LATE NIGHT SATURDAY | `01:55:00` | `SCHEDULED` | Assigned vehicle 1610 is broadcasting off-schedule with no vehicle covering 3727__T1_UISA |
| `4188__GN3_UISA` | Route GREEN LATE NIGHT SATURDAY | `01:40:00` | `SCHEDULED` | Assigned vehicle 2642 is broadcasting off-schedule with no vehicle covering 4188__GN3_UISA |
| `4076__Y2_UI_SA` | Route YELLOW LATE NIGHT SATURDAY | `02:00:00` | `SCHEDULED` | Assigned vehicle 1350 is broadcasting off-schedule with no vehicle covering 4076__Y2_UI_SA |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-06 07:00:17` | `45.65%` | `0.0%` | 46 | 15 | `+0.0s` |
| `2026-12-06 06:30:17` | `4.17%` | `0.0%` | 48 | 15 | `+0.0s` |
| `2026-12-06 06:00:17` | `13.04%` | `0.0%` | 46 | 17 | `+0.0s` |
| `2026-12-06 05:30:17` | `3.64%` | `0.0%` | 55 | 23 | `+0.0s` |
| `2026-12-06 05:00:17` | `7.02%` | `0.0%` | 57 | 28 | `+0.0s` |
| `2026-12-06 04:30:17` | `15.15%` | `0.0%` | 66 | 29 | `+0.0s` |
| `2026-12-06 04:00:17` | `12.86%` | `0.0%` | 70 | 29 | `+0.0s` |
| `2026-12-06 03:30:17` | `14.08%` | `0.0%` | 71 | 29 | `+0.0s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-06T07:00:17.529000+00:00`.*
