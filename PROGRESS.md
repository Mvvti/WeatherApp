# Weather Widget — Progress

## Etap 1 — Inicjalizacja projektu
- Status: ✅ ukończony
- Co zostało zrobione: Projekt electron-vite + React + TypeScript + Tailwind skonfigurowany, struktura katalogów stworzona, typecheck przechodzi
- Pliki zmienione: package.json, vite.config.ts, tsconfig.json, tailwind.config.js, src/renderer/src/main.tsx, App.tsx, index.css
- Następny etap: Konfiguracja okna Electron

## Etap 2 — Konfiguracja okna Electron (frameless widget)
- Status: ✅ ukończony
- Co zostało zrobione: BrowserWindow skonfigurowany jako widget (frameless, transparent, alwaysOnTop, skipTaskbar), IPC bridge przez contextBridge z metodą onMoveWindow
- Pliki zmienione: src/main/index.ts, src/preload/index.ts, src/renderer/src/App.tsx
- Następny etap: Klient OpenWeatherMap API

## Etap 3 — Klient OpenWeatherMap API + hook useWeather
- Status: ✅ ukończony
- Co zostało zrobione: Klient API (fetchCurrentWeather, fetchForecast, searchCity), hook useWeather z auto-odświeżaniem i obsługą błędów, weatherMapper mapujący kody pogody na klucze animacji
- Pliki zmienione: src/renderer/src/api/openweather.ts, src/renderer/src/hooks/useWeather.ts, src/renderer/src/utils/weatherMapper.ts
- Następny etap: Store ustawień + widok główny

## Etap 4 — Store ustawień (Zustand) + wyświetlanie pogody
- Status: ✅ ukończony
- Co zostało zrobione: Zustand store z persist (city, apiKey, units, refreshMinutes), komponent WeatherMain z glassmorphism, App.tsx podłączony do store i hooka
- Pliki zmienione: src/renderer/src/store/settingsStore.ts, src/renderer/src/components/WeatherMain.tsx, src/renderer/src/App.tsx
- Następny etap: System animacji

## Etap 5A — Particle effects (deszcz, śnieg, błyskawica)
- Status: ✅ ukończony
- Co zostało zrobione: Rain (40 kropel CSS keyframes), Snow (35 płatków z kołysaniem), Lightning (flash + SVG zygzak co 3-8s przez Framer Motion)
- Pliki zmienione: src/renderer/src/components/Particles/Rain.tsx, Snow.tsx, Lightning.tsx
- Następny etap: AnimatedBackground

## Etap 5B — AnimatedBackground
- Status: ✅ ukończony
- Co zostało zrobione: Komponent spinający wszystkie efekty — gradienty per warunek pogodowy, słońce (pulsujące), mgła (dwa warstwy), gwiazdy nocne (12 kropek), AnimatePresence dla płynnych przejść między gradientami
- Pliki zmienione: src/renderer/src/components/AnimatedBackground.tsx, App.tsx
- Następny etap: Prognoza

## Etap 6 — Prognoza godzinowa i dzienna
- Status: ✅ ukończony
- Co zostało zrobione: HourlyForecast (6 pozycji poziomo), DailyForecast (5 dni pionowo), przełączanie widoków main/forecast z animacją Framer Motion
- Pliki zmienione: src/renderer/src/components/HourlyForecast.tsx, DailyForecast.tsx, App.tsx
- Następny etap: Drag & drop + tray

## Etap 7 — Drag & drop + zapamiętywanie pozycji + tray
- Status: ✅ ukończony
- Co zostało zrobione: Pozycja okna zapisywana w electron-store i odtwarzana przy starcie, tray icon z menu (pokaż/ukryj, odśwież, zamknij), IPC refresh-weather, useWeather reaguje na refresh z tray
- Pliki zmienione: src/main/index.ts, src/main/tray.ts, src/preload/index.ts, src/renderer/src/hooks/useWeather.ts
- Następny etap: Panel ustawień

## Etap 8 — Panel ustawień
- Status: ✅ ukończony
- Co zostało zrobione: Autostart Windows przez IPC (ipcMain.handle get/set-autostart), komponent Settings z polami klucz API / miasto / jednostki / częstotliwość / autostart, trzeci widok 'settings' w App.tsx, przycisk ⚙ zawsze widoczny
- Pliki zmienione: src/main/autostart.ts, src/main/index.ts, src/preload/index.ts, src/renderer/src/components/Settings.tsx, App.tsx
- Następny etap: Pakowanie do .exe

## Poprawki wizualne (po etapie 8)
- Status: ✅ ukończony
- Co zostało zrobione:
  - Naprawiono kodowanie °C (unicode escape °)
  - Usunięto emoji (💧💨🔽) — zastąpione tekstem (nie renderowały się w Electron/Windows)
  - Dodano lang=pl do API calls (opisy po polsku)
  - Zwiększono okno do 360×540px
  - Naprawiono flex layout (AnimatePresence nie renderuje DOM — dodano wrapper div.flex-1)
  - WeatherMain: metryki jako flex rows zamiast grid cols-3, truncate na mieście
  - App.tsx: poprawna hierarchia flex-col z min-h-0

## Poprawki wizualne i UX (po etapie 8)
- Status: ✅ ukończony
- Co zostało zrobione:
  - alwaysOnTop wyłączone — widget nie przykrywa innych okien
  - Tło widgetu całkowicie usunięte — w pełni przezroczysty, tapeta widoczna pod widgetem
  - Usunięto nagłówek (miasto, kraj, data/godzina) z WeatherMain
  - Usunięto przycisk ustawień (⚙) i przycisk Prognozy z App.tsx
  - Usunięto karty metryk (wilgotność, wiatr, ciśnienie) z WeatherMain
  - Przeniesiono "Odczuwalnie X°" nad opis pogody
  - App.tsx uproszczony — tylko widget, bez widoku forecast i settings
- Pliki zmienione: src/main/index.ts, src/renderer/src/components/AnimatedBackground.tsx, src/renderer/src/components/WeatherMain.tsx, src/renderer/src/App.tsx
- Następny etap: Okno prognozy

## Etap 10 — Okno prognozy (drugie okno Electrona)
- Status: ✅ ukończony
- Co zostało zrobione: createForecastWindow() w index.ts (400×580, frame:true), IPC open-forecast, openForecast w preload, nowy ForecastView.tsx (pobiera dane przez useWeather z settingsStore), klik w WeatherMain otwiera okno, pozycja "Prognoza" w tray, fokus zamiast duplikatu jeśli okno już otwarte
- Pliki zmienione: src/main/index.ts, src/main/tray.ts, src/preload/index.ts, src/renderer/src/App.tsx, src/renderer/src/components/WeatherMain.tsx
- Nowe pliki: src/renderer/src/components/ForecastView.tsx
- Następny etap: Pakowanie do .exe
