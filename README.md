# CAR CRASH GAME — by SIDD

**Version:** 1.0.0

## Downloads

- **[Windows EXE](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.0/CarCrashGame-1.0.0.exe)** — compact Windows launcher (about 269 KB). It extracts the compressed game into your local app-data folder and opens it in your default browser. It uses your installed browser; it does not bundle a second browser.
- **[Portable folder ZIP](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.0/CarCrashGame-1.0.0-Portable.zip)** — extract the ZIP, open the `CarCrashGame-Portable` folder, and double-click `index.html`.
- **[Single HTML file](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/download/v1.0.0/index.html)** — the full browser game in one file.

## Play offline

The portable ZIP includes the complete game in `index.html`. No Node.js, npm, local server, or internet connection is required to play. Use a recent desktop browser with WebGL enabled.

## Development

The original Vite/React/Three.js application source is stored in `source/chunk-00.b64` through `source/chunk-07.b64` as a compact archive. The GitHub Actions workflow restores it, installs dependencies, builds and verifies the one-file HTML, compiles the Windows launcher, and updates the release assets.

For a local development build:

- Node.js 22+
- `npm install`
- `npm run build`

## Release

- Release: [v1.0.0](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/releases/tag/v1.0.0)
- Build workflow: [GitHub Actions](https://github.com/siddop422/CAR-CRASH-GAME-BY-SIDD/actions)
