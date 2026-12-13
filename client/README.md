# Reflow client

Reflow helps people rename lots of files at once. This is the desktop app: a React UI in a
[Tauri 2](https://v2.tauri.app) window, with the C# file engine (Reflow.Core) running next to it
as a small background program (a Tauri "sidecar").

## How it fits together

```
React UI (src/)  --invoke('reflow_call')-->  Rust shell (src-tauri/)  --JSON lines over stdin/stdout-->  Reflow.Host (.NET 10)
```

- `src/lib/bridge.js` is the only place the UI talks to the desktop shell (folder picker, open folder, window controls, backend calls).
- `src/lib/reflow.js` is the UI's client for the C# `ReflowController` methods.
- `src-tauri/src/backend.rs` starts the sidecar, keeps it running and matches replies to requests. The UI has no shell permissions.

## Requirements

- Node 22.12+
- Rust (stable) and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS
- .NET 10 SDK, to build the sidecar

## Getting started

```sh
npm install
# Build the C# sidecar into src-tauri/binaries/. Point it at the backend source
# (defaults to ../backend when this sits next to it in the Reflow repo):
REFLOW_BACKEND_SRC=/path/to/backend npm run sidecar
npm run dev      # run the app with hot reload
npm run build    # make an installer for this OS
npm run lint
```

`npm run dev:web` serves the UI alone in a browser, without the desktop shell, for quick styling work.
