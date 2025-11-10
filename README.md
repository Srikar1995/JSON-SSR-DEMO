# JSON SSR Demo

This Angular 17 Universal sample renders a simple page entirely from JSON definitions, inspired by Axis UI Generator. The JSON describes both widget structure (alert + data grid) and row data. The goal is to let you compare client-side rendering versus server-side rendering (SSR) in the same app.

## Getting Started

```bash
npm install
```

## Run in CSR mode (Angular dev server)

```bash
npm run serve:csr
```

Visit `http://localhost:4200` to load the client-rendered version. On another Windows machine in the same network, browse to `http://<your-lan-ip>:4200`.

## Run in SSR mode (Angular Universal)

```bash
npm run serve:ssr
```

Visit `http://localhost:4300` (or `http://<your-lan-ip>:4300` from Windows clients) to load the server-rendered version that streams HTML generated from the same JSON. Keep the CSR server running in a separate terminal if you want to compare behaviour side-by-side.

## Build

```bash
npm run build
```

Outputs both browser and server bundles with the JSON-driven demo pre-rendered.

## Project Layout

- `src/app/data/demo-json.service.ts` – hard-coded JSON mimicking Axis data grid + alert outputs
- `src/app/components/json-ui-renderer` – dispatcher that turns JSON blocks into components
- `src/app/components/json-data-grid` – lightweight table implementation based on the grid config
- `src/app/components/json-alert` – alert component mirroring the Axis configuration snippet

The root `AppComponent` renders the widgets and shows the raw JSON payloads so you can inspect the structure while profiling CSR vs SSR.
