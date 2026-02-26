# Microfrontend Architecture

This folder follows a **Module Federation** microfrontend setup with a **host (shell)** and **remote** apps.

## Structure

```
micro-frontend/
├── package.json          # Root workspace scripts
├── shell/                # Host app – loads remotes and provides layout/navigation
│   ├── src/
│   │   ├── App.tsx       # Shell layout + routes (lazy-loads mood-tracker)
│   │   └── main.tsx
│   └── vite.config.ts   # Federation: remotes → moodTracker
├── mood-tracker/         # Remote app – AI Mood & Mental Health Tracker
│   ├── src/
│   │   ├── MoodTrackerApp.tsx  # Exposed entry for shell
│   │   ├── layout/
│   │   ├── pages/       # Dashboard, Log mood, History, AI Insights
│   │   ├── hooks/
│   │   └── styles/
│   └── vite.config.ts   # Federation: exposes ./MoodTrackerApp
└── README.md
```

## Standards (microfrontend architecture)

- **Single host**: One shell app that owns the top-level layout and routing.
- **Remotes**: Each remote is a separate app that exposes one or more modules via Module Federation.
- **Shared dependencies**: React, React-DOM, and React Router are shared between host and remotes to avoid duplication.
- **Independent builds**: Shell and mood-tracker can be built and deployed separately; the shell loads the remote at runtime by URL.
- **Run standalone**: The mood-tracker app can run on its own (e.g. `npm run dev` in `mood-tracker`) for development without the shell.

### URL connectivity and routing

- **Single Router**: The shell owns the only `BrowserRouter`. The mood-tracker does not nest a second router; it uses the shell’s `useLocation` / `useNavigate` and derives the current subpath from the URL so the address bar and UI stay in sync.
- **Route memory**: The last visited mood-tracker path (e.g. `/mood-tracker/log`) is stored in `sessionStorage` (`healthhub-last-mood-tracker-path`). Clicking “Mood & Mental Health” in the shell sends the user back to that path instead of always `/mood-tracker`.
- **Navigation logging**: Shell and mood-tracker both log route changes (e.g. `[HealthHub Shell] / → /mood-tracker`, `[HealthHub] MoodTracker /mood-tracker → /mood-tracker/log`) and remote load events to the console for debugging.
- **Memoization**: Route-level pages (Dashboard, LogMood, History, Insights) and list items (HistoryItem, InsightItem) are wrapped in `React.memo`; callbacks use `useCallback` / `useMemo` where appropriate to limit re-renders.

## Routes

| Path | Description |
|------|-------------|
| `/` | Shell home |
| `/about` | **About** – Project and routing documentation (single source of truth) |
| `/mood-tracker` | Mood Tracker dashboard |
| `/mood-tracker/log` | Log a new mood check-in |
| `/mood-tracker/history` | List of past check-ins |
| `/mood-tracker/history/:id` | **Nested** – Detail view for one entry (more info) |
| `/mood-tracker/insights` | AI-style insights |
| `/mood-tracker/about` | About the Mood Tracker app (links to `/about` for full doc) |

## AI Mood & Mental Health Tracker (mood-tracker)

- **Dashboard**: Latest check-in, weekly average mood.
- **Log mood**: Mood (1–5), energy, anxiety, sleep, optional note; persisted in `localStorage`.
- **History**: List and delete past check-ins; **click an entry** to open the nested detail page.
- **Entry detail** (nested): Full view for one check-in (energy, anxiety, sleep, note, delete).
- **AI-style insights**: Pattern-based tips and encouragement from your data (ready to plug in a real AI API later).
- **About**: Short app description and link to the main About page for project and routing.

## Setup and run

### 1. Install dependencies

From this folder (`micro-frontend/`):

```bash
npm install
cd shell && npm install && cd ../mood-tracker && npm install
```

Or with workspaces (from repo root if you have a root `package.json` with workspaces):

```bash
npm install
```

### 2. Run in development

**Option A – Use built remote (recommended for Module Federation)**

Many Module Federation setups work best when the remote is served from a **built** output:

```bash
# Terminal 1: build and serve the remote
cd mood-tracker && npm run build && npm run preview

# Terminal 2: run the shell (loads remote from http://localhost:5001)
cd shell && npm run dev
```

Then open **http://localhost:5000**. Use “Mood & Mental Health” to open the mood-tracker.

**Option B – Run mood-tracker standalone**

Run only the mood-tracker app (no shell):

```bash
cd mood-tracker && npm run dev
```

Open **http://localhost:5001** for the Mood & Mental Health Tracker by itself.

### 3. Production build

- **React 19**: Shell and mood-tracker use `react` and `react-dom` `^19.0.0`.
- **Environment**: For production, set `VITE_MOOD_TRACKER_URL` to the deployed remote entry URL (see `shell/.env.example`). Development defaults to `http://localhost:5001/assets/remoteEntry.js`.
- **Build**: Production builds use minification (`esbuild`) and no source maps. Development keeps source maps and skips minify for federation debugging.

```bash
# Build remote first (shell references its URL)
cd mood-tracker && npm run build

# Build shell (optionally set VITE_MOOD_TRACKER_URL in .env.production)
cd ../shell && npm run build
```

### 4. Production-ready details

- **.gitignore**: Root and `micro-frontend/` include ignores for `node_modules/`, `dist/`, `.env`, `.env.local`, logs, and IDE/OS files.
- **Error boundaries**: Shell and mood-tracker wrap the app (and shell wraps the remote Suspense) in an `ErrorBoundary` so runtime errors show a fallback UI instead of a white screen.
- **Env-based remote URL**: Shell `vite.config.ts` uses `loadEnv`; set `VITE_MOOD_TRACKER_URL` in `.env.production` for the production remote entry URL.

## Ports

| App          | Dev  | Preview (built) |
|-------------|------|------------------|
| shell       | 5000 | 5000             |
| mood-tracker| 5001 | 5001             |

The shell expects the mood-tracker remote at `http://localhost:5001/assets/remoteEntry.js` in dev/preview; adjust in `shell/vite.config.ts` for your environment.
