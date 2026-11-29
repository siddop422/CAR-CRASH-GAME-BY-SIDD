# CAR CRASH GAME — by SIDD

**Latest version:** 1.0.1

## Downloads

- **[Standalone Windows EXE — v1.0.1](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.1/CarCrashGame-1.0.1-Standalone.exe)** — a single portable Windows x64 game executable containing the game and its Chromium runtime. It opens its own desktop window and does not launch Chrome, Edge, or another installed browser. No separate game files are required.
- **[Portable HTML folder ZIP — v1.0.1](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.1/CarCrashGame-1.0.1-Portable.zip)** — extract the ZIP, open the CarCrashGame-Portable folder, and double-click index.html.
- **[Single HTML file — v1.0.1](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.1/index.html)** — the complete browser game in one file.

## Windows EXE

The standalone EXE bundles Electron/Chromium and the full game. It is a portable self-extracting application: the embedded runtime is unpacked to a temporary folder when it runs, then the game starts in its own window. It does not depend on the system's default browser and does not need an internet connection.

The EXE is much larger than the old launcher because it contains the full Chromium engine. It is an unsigned build, so Windows SmartScreen may show a first-run warning.

## Offline HTML version

The portable ZIP includes the complete game in index.html. No Node.js, npm, local server, or internet connection is required to play. Use a recent desktop browser with WebGL enabled.

## Development

The original Vite/React/Three.js application source is stored in source/chunk-00.b64 through source/chunk-07.b64 as a compact archive. The GitHub Actions workflow restores it, builds and verifies the one-file HTML, then packages the standalone Windows application.

The Windows packaging uses Electron 45.5.0 and electron-builder 26.18.1.

## Release

- [Latest release — v1.0.1](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/tag/v1.0.1)
- [All releases](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases)
- [GitHub Actions build history](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/actions)
