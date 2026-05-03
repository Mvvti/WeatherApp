# Weather Widget

Desktop weather widget for Windows built with Electron, React, TypeScript, Tailwind CSS, Framer Motion, and Open-Meteo.

The app runs as a small frameless widget on the desktop and shows current weather conditions with animated backgrounds. It also includes a separate forecast window, tray menu controls, persisted settings, and Windows autostart support.

## Features

- Frameless transparent desktop widget
- Animated weather backgrounds
- Current weather powered by Open-Meteo
- Hourly and daily forecast in a separate window
- Tray menu with quick actions
- Persisted user settings with Zustand
- Optional Windows autostart
- Electron preload bridge with isolated IPC

## Tech Stack

- Electron
- electron-vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- electron-store
- Open-Meteo API

## Getting Started

### Requirements

- Node.js 18+
- npm 9+
- Windows 10/11 recommended

### Install

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

### Type Check

```bash
npm run typecheck
```

### Build

```bash
npm run build
```

## Project Structure

```text
weather-widget/
├─ src/
│  ├─ main/              # Electron main process
│  ├─ preload/           # Secure IPC bridge
│  └─ renderer/
│     └─ src/
│        ├─ api/         # Weather API layer
│        ├─ components/  # UI components
│        ├─ hooks/       # React hooks
│        ├─ store/       # Zustand stores
│        └─ utils/       # Mapping and helpers
├─ public/
├─ build/
└─ electron-builder.json
```

## How It Works

- The main widget window is a small frameless Electron window.
- Weather data is fetched from Open-Meteo without requiring an API key.
- User settings such as city, units, and refresh interval are stored locally.
- Clicking the widget or using the tray menu opens a second forecast window.

## Notes

- This project is currently configured as a desktop app, not an npm package.
- The repository includes Electron build configuration for packaging on Windows.

## License

MIT
