const {
  app,
  BrowserWindow,
  Menu,
  protocol,
  dialog,
  shell,
} = require('electron');
const fs = require('node:fs');
const path = require('node:path');

const APP_SCHEME = 'carcrash';
const APP_HOST = 'game';

protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
]);

app.setAppUserModelId('com.siddop422.carcrashgame');

// Keep the simulation animating when the game window is not focused.
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');

let mainWindow = null;
let gameDocument = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 900,
    minHeight: 540,
    backgroundColor: '#080b10',
    autoHideMenuBar: true,
    show: false,
    title: 'CAR CRASH GAME — by SIDD',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });

  mainWindow.removeMenu();
  mainWindow.once('ready-to-show', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
      mainWindow.maximize();
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url).catch(() => {});
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(`${APP_SCHEME}://${APP_HOST}/`)) {
      event.preventDefault();
    }
  });

  mainWindow.webContents.on('render-process-gone', (_event, details) => {
    if (details.reason !== 'clean-exit') {
      dialog.showErrorBox(
        'CAR CRASH GAME stopped',
        'The 3D game renderer stopped unexpectedly. Close and reopen the game. If this keeps happening, lower the graphics preset in Settings.'
      );
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL(`${APP_SCHEME}://${APP_HOST}/index.html`).catch((error) => {
    dialog.showErrorBox(
      'CAR CRASH GAME could not start',
      `The bundled game file could not be opened.\n\n${error.message}`
    );
  });
}

const hasSingleInstance = app.requestSingleInstanceLock();
if (!hasSingleInstance) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    try {
      Menu.setApplicationMenu(null);

      // The game is a single offline HTML file inside the packaged app.
      // A stable private scheme keeps localStorage settings between runs,
      // even though the portable EXE unpacks its runtime to a temporary path.
      const indexPath = path.join(app.getAppPath(), 'dist', 'index.html');
      gameDocument = fs.readFileSync(indexPath);

      await protocol.handle(APP_SCHEME, (request) => {
        const url = new URL(request.url);
        if (
          url.hostname !== APP_HOST ||
          (url.pathname !== '/' && url.pathname !== '/index.html')
        ) {
          return new Response('Not found', { status: 404 });
        }

        return new Response(gameDocument, {
          status: 200,
          headers: {
            'content-type': 'text/html; charset=utf-8',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          },
        });
      });

      createWindow();
    } catch (error) {
      dialog.showErrorBox(
        'CAR CRASH GAME could not start',
        `The bundled game could not be loaded.\n\n${error.stack || error.message}`
      );
      app.quit();
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
