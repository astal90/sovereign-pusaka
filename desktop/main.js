// Rebuilt from the Electron wrapper inspected in CronusUjian.exe.
// Uses the exact same game files extracted from both uploaded EXE and APK.
// Auto-update remains disabled until the new release URL has passed integrity checks.
'use strict';
const { app, BrowserWindow, protocol, net, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const WEB_ROOT = path.resolve(__dirname, 'www');
const URL_ROOT = 'app://game/';
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: {
    standard: true, secure: true, supportFetchAPI: true, corsEnabled: true
  }}
]);

function isInsideRoot(fullPath) {
  const relative = path.relative(WEB_ROOT, fullPath);
  return relative === '' ||
    (relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative));
}

app.whenReady().then(async () => {
  protocol.handle('app', request => {
    let uri;
    try { uri = new URL(request.url); } catch { return new Response('Bad request', {status: 400}); }
    let pathname;
    try { pathname = decodeURIComponent(uri.pathname); }
    catch { return new Response('Bad request', {status: 400}); }
    const relativePath = pathname.replace(/^\/+/, '') || 'index.html';
    const target = path.resolve(WEB_ROOT, relativePath);
    if (!isInsideRoot(target) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      return new Response('Not found', {status: 404});
    }
    return net.fetch(pathToFileURL(target).toString());
  });
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1280, height: 760, minWidth: 640, minHeight: 420,
    title: 'Sovereign: Pusaka (Test)',
    icon: path.join(WEB_ROOT, 'ikon.png'),
    backgroundColor: '#1a0e0a', autoHideMenuBar: true,
    webPreferences: {nodeIntegration: false, contextIsolation: true, sandbox: true}
  });
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
    }
    if (input.type === 'keyDown' && input.key === 'F5') win.reload();
  });
  await win.loadURL(URL_ROOT + 'index.html');
});
app.on('window-all-closed', () => app.quit());
