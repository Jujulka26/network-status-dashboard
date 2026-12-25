<div align="center">

# NetWatch

**A live dashboard for the health of an office building's network, floor by floor**

<p>
  <a href="https://github.com/Jujulka26/network-status-dashboard/actions/workflows/deploy.yml"><img alt="deploy" src="https://img.shields.io/github/actions/workflow/status/Jujulka26/network-status-dashboard/deploy.yml?branch=main&style=flat-square&label=deploy"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript%206-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS%204-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
</p>

<p>
  <a href="https://jujulka26.github.io/network-status-dashboard/">Live demo</a> ·
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#getting-started">Getting started</a>
</p>

</div>


![NetWatch overview with device counts, bandwidth chart and alerts](docs/dashboard.png)

NetWatch gives an IT team one place to see which device is failing, where it is in the building and what to do about it.

> [!NOTE]
> This is a front-end demo. All devices, traffic and camera pictures are sample data, and the live updates are simulated in the browser.

## Features

| Area | What you can do |
|---|---|
| **Overview** | See total devices, connected clients, bandwidth and overall health |
| **Bandwidth chart** | Follow upload and download for the last 24 hours, with the current hour updating live |
| **Alerts** | Filter, mark as checked, and jump to the affected device |
| **Network topology** | Explore a map of routers, switches, access points and servers |
| **Floor plans** | See device positions, camera previews and metrics for each floor |
| **Remote control** | Open a simulated terminal session for each device |
| **Preferences** | Choose English, Chinese or Malay, a light or dark theme, the refresh interval and a compact view |

## Screenshots

| Network topology | Remote control, dark theme |
|---|---|
| ![Topology map with the details of one server](docs/topology.png) | ![Terminal session next to a camera preview](docs/remote-control.png) |

## How it works

```mermaid
flowchart LR
    data["lib/network-data.ts<br/>sample devices and simulated updates"] --> dash["Dashboard state"]
    dash --> overview["Overview and alerts"]
    dash --> chart["Bandwidth chart<br/>Recharts"]
    dash --> map["Topology<br/>React Flow, d3-force"]
    dash --> floors["Floor plans"]
    text["lib/content-translations.ts<br/>Chinese and Malay"] --> dash
```

## Getting started

You need [Node.js](https://nodejs.org/) 22 or newer and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/Jujulka26/network-status-dashboard.git
cd network-status-dashboard
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the app for production |
| `pnpm lint` | Checks the code style |
| `pnpm typecheck` | Checks the TypeScript types |

## Deployment

Every push to `main` builds a static version of the site and publishes it to GitHub Pages. See [`deploy.yml`](.github/workflows/deploy.yml).

## Project structure

```
app/                        Pages, layout and global styles
components/dashboard/       The dashboard's own components
components/ui/              Shared building blocks such as buttons and dialogs
lib/network-data.ts         Sample data and the simulated live updates
lib/content-translations.ts Chinese and Malay text for the sample data
```
