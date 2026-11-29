# CAR CRASH GAME — by SIDD

**Latest version:** 1.1.0 — Apex 3D Automotive & Crash Physics Studio

## Downloads — v1.1.0

- **[Standalone Windows x64 EXE](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.1.0/CarCrashGame-1.1.0-Standalone.exe)** — one portable EXE containing the game and Chromium runtime.
- **[EXE-only ZIP](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.1.0/CarCrashGame-1.1.0-EXE-Only.zip)** — contains exactly one file: the standalone EXE.
- **[HTML launcher ZIP](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.1.0/CarCrashGame-1.1.0-HTML-Portable.zip)** — self-contained `index.html`, `Launch-Game.bat`, and instructions.
- **[Complete ZIP](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.1.0/CarCrashGame-1.1.0-Complete.zip)** — includes both the standalone Windows EXE and the portable HTML edition.
- **[Single HTML file](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.1.0/index.html)** — direct browser version.

[All releases](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases) · [Build history](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/actions)

## What's in 1.1.0

- Latest Apex 3D vehicle fleet and procedural vehicle models.
- Real-time driving physics, steering, suspension, and crash response.
- Dynamic body-panel deformation, detachable parts, and rigid debris.
- Civilian and police vehicle rigs, lighting, doors, hood, and trunk controls.
- Crash telemetry, camera presets, graphics settings, audio, and optional touch controls.
- Self-contained offline HTML with no remote fonts, scripts, or assets.

## Windows EXE

The standalone EXE bundles the game with Electron/Chromium and opens in its own desktop window. It does not launch Chrome, Edge, or another installed browser and requires no separate runtime. The build is portable and unsigned, so Windows SmartScreen may display a first-run warning.

The EXE-only ZIP intentionally contains only the EXE. The EXE is already a self-extracting portable application; the ZIP is an additional distribution option, not a way to eliminate the Chromium runtime size.

## HTML edition

Extract the HTML launcher ZIP, open its folder, then double-click `Launch-Game.bat` or `index.html`. The complete game is embedded in the single HTML file. No Node.js, npm, local server, internet connection, or installer is required. Use a modern desktop browser with WebGL enabled.

## Source and builds

The latest React/Three.js source is stored in ordered Base64 archive chunks under `source/`. GitHub Actions restores it, type-checks the project, runs simulation tests, builds the one-file HTML, packages the Windows x64 EXE, verifies the ZIP contents and SHA-256, and publishes the release.