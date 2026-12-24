# UrbanNerve

**Explore how a monsoon warning could change road, drainage, traffic and waste operations across Pune.**

![React](https://img.shields.io/badge/React-9A1218?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-313946?style=flat-square) ![SVG](https://img.shields.io/badge/SVG-475569?style=flat-square) ![Simulation](https://img.shields.io/badge/Simulation-7A4044?style=flat-square)

[Demo walkthrough](#demo-walkthrough) · [Four simulated agents](#four-simulated-agents) · [Run locally](#run-locally) · [Change a scenario](#change-a-scenario)

This interactive prototype uses local scenarios and simulated data. It does not connect to municipal sensors or dispatch real work orders.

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

## Run locally

```sh
npm ci
npm run dev
```

Open the Vite URL. Run `npm run build` to check the static bundle.

## Change a scenario

Start with [scenarios](src/data/scenarios.js), then compare the [agent definitions](src/data/agents.js), [work orders](src/data/workOrders.js) and [inaction log](src/data/inactionLog.js). Keep ward references consistent across these files.

[Project documentation](DOCUMENTATION.md)

[Earlier project notes](https://github.com/Parikshit006/UrbanNerve/blob/871624898e959bbc3955fa4b2bd5dba3d4135001/README.md)
