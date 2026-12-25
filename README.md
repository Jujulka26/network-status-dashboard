# NetWatch: Building Network Monitor

A dashboard that shows the health of an office building's network, floor by floor. It is a front-end demo: all devices, traffic and camera pictures are sample data, and the live updates are simulated in the browser.

**Live demo:** https://jujulka26.github.io/network-status-dashboard/

![NetWatch dashboard](docs/dashboard.png)

## Features

- **Overview:** total devices, connected clients, bandwidth and overall health
- **Bandwidth chart:** upload and download for the last 24 hours, with the current hour updating live
- **Alerts:** filter, mark as checked, and jump to the affected device
- **Network topology:** an interactive map of routers, switches, access points and servers
- **Floor plans:** device positions, camera previews and metrics for each floor
- **Remote control:** a simulated terminal session for each device
- **Preferences:** English, Chinese and Malay, light and dark themes, refresh interval and compact view

## Built with

Next.js, React, TypeScript, Tailwind CSS, Radix UI, Recharts, React Flow and d3-force.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22 or newer and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the app for production |
| `pnpm lint` | Checks the code style |
| `pnpm typecheck` | Checks the TypeScript types |

## Deployment

Every push to `main` builds a static version of the site and publishes it to GitHub Pages. See [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Project structure

- `app/`: pages, layout and global styles
- `components/dashboard/`: the dashboard's own components
- `components/ui/`: shared building blocks such as buttons and dialogs
- `lib/network-data.ts`: sample data and the simulated live updates
- `lib/content-translations.ts`: Chinese and Malay text for the sample data
