# COL BANK Workshop Starter

Minimal React + TypeScript + Vite application with a blank screen. Use this exact baseline for both workshop demonstrations: implementing the same Figma design first without Code Connect, then with Code Connect.

## Run

Requires Node.js 22.12+ (or a newer version supported by Vite).

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). An empty page is the expected result.

## Validate

```sh
npm run lint
npm run build
npm run test:e2e
```

Browser tests check the empty page on desktop and mobile and verify that a component from the installed Design System can render. Install Chromium once with `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an existing compatible executable.

## Design System

`@col-bank/react` remains installed from `vendor/col-bank-react-0.1.0.tgz`. Keep this archive with the project so installation does not require building the separate Design System repository.

Components are available for future implementation:

```tsx
import { Button, ThemeProvider } from "@col-bank/react";
```

The starter renders no components. `src/main.tsx` already loads the Design System stylesheet and the existing local Inter font files. No Figma MCP connection or Code Connect configuration is included in this application.

## Structure

```text
src/
  App.tsx          # Empty application
  main.tsx         # React entry point and shared stylesheet imports
  index.css        # Minimal global styles
public/            # Optional future static assets (currently empty)
tests/
  starter.spec.ts  # Blank-page and Design System smoke checks
vendor/
  col-bank-react-0.1.0.tgz
```

Vite, TypeScript, lint, and browser-test configuration files remain at the project root. Begin each workshop implementation from the same saved baseline; the starter contains no banking screens, routing, or mock data.
# simple-front-col-bank
