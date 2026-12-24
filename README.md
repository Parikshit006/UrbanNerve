# UrbanNerve

**Explore how a monsoon warning could change road, drainage, traffic and waste operations across Pune.**

![React](https://img.shields.io/badge/React-9A1218?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-313946?style=flat-square) ![SVG](https://img.shields.io/badge/SVG-475569?style=flat-square) ![Simulation](https://img.shields.io/badge/Simulation-7A4044?style=flat-square)

[Demo walkthrough](#demo-walkthrough) · [Four simulated agents](#four-simulated-agents) · [System map](#system-map) · [Trace a scenario](#trace-a-scenario) · [State and rendering](#state-and-rendering) · [Run locally](#run-locally) · [Adding a fourth scenario](#adding-a-fourth-scenario)

UrbanNerve is a React simulation for Pune municipal operations. It uses scripted scenarios to demonstrate coordination across services. The forecasts, sensor readings, savings and work orders are illustrative. No city infrastructure is connected.

## Demo walkthrough

1. Explore the ward map and inspect the current alerts.
2. Enable **Monsoon Mode**. Compare the drainage risk with the road maintenance response.
3. Open a work order to see its reasoning. Use the inaction log to compare the scenario with a delayed response.

## Four simulated agents

| Agent | Operational question |
| --- | --- |
| FloodGuard | Which wards face drainage pressure? |
| RoadSense | Which road defects could worsen during rainfall? |
| WasteFlow | Where might collection need attention? |
| TrafficPulse | How could disruptions affect traffic? |

## System map

```mermaid
flowchart TD
 A[Local scenario definitions] --> B[Timeline component]
 B --> C[Visible steps]
 D[Monsoon context] --> E[Dashboard layout and banner]
 F[Ward data] --> G[City map]
 H[Work order fixtures] --> I[Order details modal]
 J[Inaction records] --> K[Delayed response comparison]
```

## Trace a scenario

Choose **Preemptive Flood Prevention**. The fictional scenario starts with 94 mm of rain forecast over six hours and a Ward 14 drain reading of 71% capacity. FloodGuard issues an alert to RoadSense. Follow the remaining timeline and compare the proposed action with the visible consequences of a delay.

These values are written into [scenarios.js](src/data/scenarios.js). The [timeline component](src/components/Scenarios.jsx) reveals predefined steps. The result is repeatable for a demo and should not be interpreted as a forecast from a trained model.

## State and rendering

| Data or state | Consumer | What to review |
| --- | --- | --- |
| `monsoonMode` | [Application root](src/App.jsx) and [banner](src/components/MonsoonBanner.jsx) | Shared context, layout and visibility |
| Ward definitions | [Map section](src/components/MapSection.jsx) | Identifiers, names and map labels |
| Work orders | [Work order modal](src/components/WorkOrders.jsx) | Selected record, title and explanation |
| Feed entries | [Collaboration feed](src/components/CollaborationFeed.jsx) | Cross-team message order |
| Deferred actions | [Inaction log](src/components/InactionLog.jsx) | How delayed outcomes are presented |

## Run locally

```sh
npm ci
npm run dev
```

Open the Vite URL. Run `npm run build` to check the static bundle.

## Adding a fourth scenario

1. Add a unique ID, title, subtitle, illustrative outcome and ordered steps to the [scenario list](src/data/scenarios.js).
2. Check each step’s agent, text and type. The component styles action steps differently from checks.
3. Compare any linked ward, order and feed references manually. The panels read separate data files.
4. Replay the scenario, toggle Monsoon Mode and close the details modal. Check both desktop and narrow layouts before building.

A live integration would need timestamped observations, explicit stale-data states and a human approval path before any operational dispatch.

## Change a scenario

Start with [scenarios](src/data/scenarios.js), then compare the [agent definitions](src/data/agents.js), [work orders](src/data/workOrders.js) and [inaction log](src/data/inactionLog.js). Keep ward references consistent across these files.

[Project documentation](DOCUMENTATION.md)

[Earlier project notes](https://github.com/Parikshit006/UrbanNerve/blob/871624898e959bbc3955fa4b2bd5dba3d4135001/README.md)
