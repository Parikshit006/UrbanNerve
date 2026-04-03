# UrbanNerve - Smart City Operations Dashboard

**UrbanNerve** is a production-grade, interactive smart city operations dashboard developed as a high-fidelity prototype. Specifically tailored for the Pune Municipal Corporation (PMC), it demonstrates a proactive, fully autonomous system for managing city infrastructure and anticipating issues like flooding, road failures, and waste overflow.

> [!NOTE]
> This prototype is designed as an interactive, dark-themed static React application to simulate the capabilities of real-time multi-agent autonomous monitoring for smart cities.

---

## Technical Stack

- **Framework:** React + Vite
- **Styling:** Custom CSS (Dark-themed visual design system)
- **Visualizations:** Interactive SVG maps for mapping out PMC zones and wards
- **Architecture:** Client-side static application leveraging modular React components to simulate live data feeds.

---

## Core Philosophy: Preemptive Autonomy

Unlike traditional dashboards that only visualize what has already broken, UrbanNerve is built around **autonomous, preemptive action**. Four domain-specific AI agents monitor real-time inputs (mocked in the prototype), cross-communicate to contextualize risks, run cost-benefit analyses, and auto-dispatch resolutions before humans even report a problem.

---

## Autonomous AI Agents

UrbanNerve showcases four specialized AI Agents that continuously process data and communicate to mitigate urban risks.

### 1. 🌊 FloodGuard
- **Domain:** Drainage, weather, and flood risk management.
- **Data Inputs:** IMD weather forecasts, drain sensor data, and historical flood patterns.
- **Key Capabilities:**
  - Cross-references incoming rainfall predictions with current drain capacities.
  - Checks historical records to predict likelihood of ward flooding based on sensor patterns.
  - **Cross-agent communication:** Alerts `RoadSense` when heavy rains are incoming to elevate pothole repairs from standard to critical priority.

### 2. 🛣️ RoadSense
- **Domain:** Infrastructure and road health maintenance.
- **Data Inputs:** GPS citizen reports (PMC Care app), weather risk (from FloodGuard), and road age data.
- **Key Capabilities:**
  - Aggregates clustered citizen reports to triangulate road base failures.
  - Calculates cost savings of immediate patching versus post-monsoon major repair.
  - Automatically dispatches Work Orders (e.g., WO-2041) to the PWD.
  - **Cross-agent communication:** Queries `FloodGuard` on imminent rain risks on specific reported road stretches to accelerate SLA priority.

### 3. 🗑️ WasteFlow
- **Domain:** Sanitation and anomaly-driven waste management.
- **Data Inputs:** Bin fill loads, time-of-day analytics, traffic data (from TrafficPulse).
- **Key Capabilities:**
  - Time-aware detection: Differentiates between normal bin loads (e.g., 80% on Tuesday morning) vs anomalous (80% on Sunday night).
  - Uses alternate routing for garbage truck grids to expedite clearance before public spaces overflow.
  - **Cross-agent communication:** Listens to `TrafficPulse` to intelligently reroute garbage trucks around congestion (e.g., avoiding FC Road and taking Baner Road to save time).

### 4. 🚦 TrafficPulse
- **Domain:** City mobility and traffic signaling.
- **Data Inputs:** Congestion thresholds, accident reports, and density camera feeds.
- **Key Capabilities:**
  - Dynamically extends or adjusts green signal timings to clear acute congestion clusters.
  - Publishes alternate route advisories to connected vehicles.
  - Serves as the infrastructural backbone telling other agents what roads to avoid.

---

## Interactive Features

### 1. Simulated Live Scenarios
The dashboard allows users to trigger live scenarios that illustrate the "thinking" paths of the agents.
- **Preemptive Flood Prevention:** Simulates how FloodGuard aggregates sensor data + IMD forecasts to identify a 91% confidence flood event 6 hours ahead of time, subsequently auto-dispatching a pump crew.
- **Road Failure Prediction:** Demonstrates `RoadSense` escalating a pothole fix based on incoming rain queries to `FloodGuard`, saving heavy reconstruction costs (estimated ₹1.8L prevented).
- **Overflow Prevention:** Spotlights `WasteFlow` catching anomalous bin sensors and utilizing `TrafficPulse` to dynamically alter the route of truck GT-04, achieving a rapid preemptive clear.

### 2. "Monsoon Mode" Global State
A system-wide toggle simulating high-stress conditions during the Indian Monsoon. Toggling it alters agent priority thresholds, changes UI color indications to stress levels, and reveals cross-agent synchronizations under peak load.

### 3. Explainable Autonomy Work Order Modals
When the system takes action (e.g., dispatching a PWD crew), users can inspect *why* it did it. Modals reveal an auditable breakdown of the decision matrix—the triggers utilized, agents conferred, and confidence intervals—assuring PMC officials that actions are transparent.

### 4. The Inaction Log
Calculates the estimated physical and financial cost had the dashboard's simulated AIs **not** intervened preemptively (e.g., "₹2.1L flood damage prevented in Ward 14").

---

## Directory Structure & Key Files

- `src/components/`
  - `MapSection.jsx`: The interactive SVG map visualizer.
  - `Scenarios.jsx`: UI for triggering the multi-agent preemptive case studies.
  - `CityHealth.jsx`, `ImpactTicker.jsx`, `TrafficPanel.jsx`: Visual data readouts reflecting current simulated states.
  - `AgentSidebar.jsx`: Real-time status logs of the actions taken by FloodGuard, RoadSense, TrafficPulse, and WasteFlow.
  - `MonsoonBanner.jsx`: Global context banner for the Monsoon Mode.
- `src/data/`
  - Contains the underlying JSON configurations mirroring the backend APIs, including `agents.js`, `scenarios.js`, and `workOrders.js`.
