# 🚌 Automated Public Transit Reliability & Ghost Bus Tracker

> Real-time monitoring and git-scraping reliability index for **Capital Area Transportation Authority** in **Lansing, MI** (Lansing Metropolitan Area, Michigan).
> **Transit System:** CATA | **Location:** Lansing, MI | **Status:** 🔴 **CRITICAL GHOSTING** | **Last Scan:** `2026-12-12T03:00:17.512000+00:00` | **Source:** live GTFS-RT feed

---

## 📊 Executive Summary Scorecard

| Metric | Value | Status / Description |
| :--- | :--- | :--- |
| **Ghost Bus Rate** | **`22.5%`** | Scheduled runs with missing transponders or unannounced cuts |
| **On-Time Adherence** | **`74.19%`** | Departures within standard window (-1m to +5m) |
| **Scheduled Active Trips** | `40` | Total runs operating in current transit schedule window |
| **Tracked Fleet Vehicles** | `29` | GPS transponders broadcasting valid coordinates |
| **Confirmed Ghost Trips** | `9` | Disappeared or unassigned scheduled runs |
| **Mean Delay** | `+256.5s` (`+4.3 min`) | Average delay across all active tracked runs |
| **Median Delay** | `+69.0s` (`+1.1 min`) | Median schedule deviation |

---

## ⏱️ Delay & Reliability Breakdown

| Category | Threshold / Definition | Trip Count | Percentage |
| :--- | :--- | :--- | :--- |
| 🟢 **On-Time** | Within -60s to +300s | 23 | 57.5% |
| ⏩ **Early Departure** | More than 1 min ahead of schedule | 6 | 15.0% |
| 🟡 **Minor Delay** | +5m to +15m late | 0 | 0.0% |
| 🔴 **Severe Delay** | Over 15m late | 2 | 5.0% |
| 👻 **Ghost / Missing** | Scheduled but no GPS or vehicle transponder | 9 | 22.5% |
| ❌ **Agency Canceled** | Explicitly reported CANCELED | 0 | 0.0% |

---

## 🚨 Top Worst Routes by Ghost Bus Rate

| Route | Total Scheduled | Tracked | Ghost Trips | Ghost Rate (%) | On-Time (%) | Avg Delay |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Route 12600** | 2 | 2 | 1 | **`50.0%`** | `100.0%` | `+2.2 min` |
| **Route 12593** | 5 | 5 | 2 | **`40.0%`** | `100.0%` | `+1.1 min` |
| **Route 12596** | 4 | 3 | 1 | **`25.0%`** | `66.67%` | `-3.7s` |
| **Route 12609** | 2 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.3 min` |
| **Route 12616** | 4 | 2 | 0 | **`0.0%`** | `50.0%` | `-4.5s` |
| **Route 12608** | 2 | 2 | 0 | **`0.0%`** | `50.0%` | `-40.0s` |
| **Route 12605** | 2 | 1 | 0 | **`0.0%`** | `50.0%` | `+0.3 min` |
| **Route 12607** | 4 | 2 | 0 | **`0.0%`** | `100.0%` | `+0.9 min` |
| **Route 12603** | 3 | 2 | 0 | **`0.0%`** | `100.0%` | `+4.1 min` |
| **Route 12615** | 2 | 1 | 0 | **`0.0%`** | `100.0%` | `+4.5 min` |

---

## 🐌 Most Delayed Routes

| Route | Avg Delay | Max Delay | Tracked Runs | On-Time Adherence |
| :--- | :---: | :---: | :---: | :---: |
| **Route 12613** | `+53.4 min (+3202.0s)` | `+59.4 min (+3562s)` | 1 | `0.0%` |
| **Route 12615** | `+4.5 min (+271.5s)` | `+4.6 min (+276s)` | 1 | `100.0%` |
| **Route 12603** | `+4.1 min (+244.3s)` | `+4.4 min (+266s)` | 2 | `100.0%` |
| **Route 12599** | `+3.4 min (+204.0s)` | `+3.4 min (+204s)` | 1 | `100.0%` |
| **Route 12600** | `+2.2 min (+130.0s)` | `+2.2 min (+130s)` | 2 | `100.0%` |
| **Route 12593** | `+1.1 min (+64.0s)` | `+3.1 min (+184s)` | 5 | `100.0%` |
| **Route 12607** | `+0.9 min (+54.2s)` | `+2.7 min (+160s)` | 2 | `100.0%` |
| **Route 12605** | `+0.3 min (+18.5s)` | `+2.5 min (+152s)` | 1 | `50.0%` |
| **Route 12609** | `+0.3 min (+16.5s)` | `+1.4 min (+85s)` | 2 | `100.0%` |
| **Route 12596** | `-0.1 min (-3.7s)` | `+1.3 min (+77s)` | 3 | `66.67%` |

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
| `4336152` | Route 12601 | `N/A` | `SCHEDULED` | Assigned vehicle 2593 is broadcasting off-schedule with no vehicle covering 4336152 |
| `4333584` | Route 12594 | `N/A` | `SCHEDULED` | Assigned vehicle 2594 is broadcasting off-schedule with no vehicle covering 4333584 |
| `4343224` | Route 12618 | `N/A` | `SCHEDULED` | Assigned vehicle 2615 is broadcasting off-schedule with no vehicle covering 4343224 |
| `4339027` | Route 12612 | `N/A` | `SCHEDULED` | Assigned vehicle 2721 is broadcasting off-schedule with no vehicle covering 4339027 |
| `4333113` | Route 12593 | `N/A` | `SCHEDULED` | Assigned vehicle 2724 is broadcasting off-schedule with no vehicle covering 4333113 |
| `4334533` | Route 12596 | `N/A` | `SCHEDULED` | Assigned vehicle 2726 is broadcasting off-schedule with no vehicle covering 4334533 |
| `4333046` | Route 12593 | `N/A` | `SCHEDULED` | Assigned vehicle 2737 is broadcasting off-schedule with no vehicle covering 4333046 |
| `4335773` | Route 12600 | `N/A` | `SCHEDULED` | Assigned vehicle 2740 is broadcasting off-schedule with no vehicle covering 4335773 |
| `4339937` | Route 12614 | `N/A` | `SCHEDULED` | Assigned vehicle 8010 is broadcasting off-schedule with no vehicle covering 4339937 |

---

## 📈 Recent Reliability Trend (Git-Scraping History)

| Timestamp | Ghost Rate (%) | On-Time (%) | Scheduled Runs | Tracked Fleet | Mean Delay |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `2026-12-12 03:00:17` | `22.5%` | `74.19%` | 40 | 29 | `+256.5s` |
| `2026-12-12 02:30:18` | `11.76%` | `79.55%` | 51 | 36 | `+195.0s` |
| `2026-12-12 02:00:17` | `14.04%` | `85.42%` | 57 | 37 | `+134.9s` |
| `2026-12-12 01:30:18` | `13.56%` | `69.39%` | 59 | 39 | `+238.6s` |
| `2026-12-12 01:00:18` | `18.64%` | `77.08%` | 59 | 41 | `+323.6s` |
| `2026-12-12 00:30:17` | `19.35%` | `76.0%` | 62 | 41 | `+294.9s` |
| `2026-12-12 00:00:17` | `20.0%` | `76.79%` | 70 | 53 | `+174.1s` |
| `2026-12-11 23:30:19` | `17.07%` | `76.12%` | 82 | 57 | `+204.7s` |

---

## 🔬 Methodology & Definitions

- **Ghost Bus**: A transit run that is published in GTFS schedules or trip updates but never arrives because no physical vehicle is assigned or broadcasting GPS positions, or because it was dropped without timely passenger notification.
- **On-Time Adherence**: Departures between 1 minute before scheduled time and up to 5 minutes after scheduled time.
- **Early Departure**: Vehicles departing more than 60 seconds early. In transit operations, early departures are treated as major service failures because passengers arrive on time only to find the vehicle already gone.
- **Excess Wait Time (EWT)**: Transit standard metric measuring variance in vehicle headway caused by vehicle bunching.
- **Git-Scraping**: Every run fetches upstream GTFS-RT binary protobuf feeds, computes reliability metrics, commits versioned JSON snapshots, and renders this dashboard automatically.

*Generated by Ghost Bus Tracker v0.1.0 at `2026-12-12T03:00:17.512000+00:00`.*
