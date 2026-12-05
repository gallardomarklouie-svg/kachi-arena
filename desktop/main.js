// PC WORTH: KACHI ARENA desktop shell.
// Loads the live game client from the game server (so game/UI changes need no app update); falls back to the
// bundled client when offline. The shell itself self-updates via electron-updater from <server>/updates/.
const { app, BrowserWindow, Menu, ipcMain, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const http = require('http'), fs = require('fs'), path = require('path');

const TITLE = 'PC WORTH: KACHI ARENA';
const ICON = path.join(__dirname, 'build', 'icon.png');
const APP_DIR = path.join(__dirname, 'app');
const userCfg = () => path.join(app.getPath('userData'), 'config.json');
const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
let serverUrl = process.env.KACHI_SERVER || read(userCfg()).serverUrl || read(path.join(__dirname, 'config.json')).serverUrl || 'ws://localhost:7350';
const httpBase = () => serverUrl.replace(/^ws/, 'http').replace(/\/+$/, '');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
function serveBundled() {
  return new Promise(res => {
    const s = http.createServer((req, r) => {
      let f = path.join(APP_DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!f.startsWith(APP_DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(APP_DIR, 'index.html');
      r.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(r);
    }).listen(0, '127.0.0.1', () => res(s.address().port));
  });
}

const older = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); } return false; };

async function fetchVersion() {
  try { const r = await fetch(httpBase() + '/version', { signal: AbortSignal.timeout(4000), cache: 'no-store' }); return r.ok ? await r.json() : null; }
  catch { return null; }
}

const page = (msg) => 'data:text/html;charset=utf-8,' + encodeURIComponent(
  `<body style="margin:0;height:100vh;display:grid;place-items:center;background:#000;color:#fff;font:600 22px Montserrat,sans-serif">${msg}</body>`);

let win, localPort;
async function loadGame() {
  const v = await fetchVersion();
  if (v && v.minAppVersion && older(app.getVersion(), v.minAppVersion)) {
    win.loadURL(page('Updating&hellip;')); return startUpdater(true);
  }
  if (v) return win.loadURL(httpBase() + '/');           // live client from the game server
  win.loadURL(`http://127.0.0.1:${localPort}/`);          // offline fallback: bundled client
}

let updaterStarted = false, mustUpdate = false;
function startUpdater(force) {
  if (force) mustUpdate = true;
  if (!app.isPackaged || updaterStarted) { if (updaterStarted && force) autoUpdater.checkForUpdates().catch(() => {}); return; }
  updaterStarted = true;
  autoUpdater.setFeedURL({ provider: 'generic', url: httpBase() + '/updates/' });
  autoUpdater.autoDownload = true;
  autoUpdater.on('error', e => console.error('updater:', e?.message));
  autoUpdater.on('update-downloaded', async () => {
    if (mustUpdate) return autoUpdater.quitAndInstall();
    const { response } = await dialog.showMessageBox(win, { type: 'info', buttons: ['Restart to update', 'Later'], defaultId: 0,
      title: TITLE, message: 'A new version of Kachi Arena is ready.' });
    if (response === 0) autoUpdater.quitAndInstall();
  });
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  check(); setInterval(check, 2 * 60 * 60 * 1000);
}

ipcMain.on('get-server-url', e => { e.returnValue = serverUrl; });
ipcMain.handle('save-server-url', (e, u) => {
  if (!/^wss?:\/\//.test(u)) return false;
  serverUrl = u;
  fs.mkdirSync(path.dirname(userCfg()), { recursive: true });
  fs.writeFileSync(userCfg(), JSON.stringify({ serverUrl }, null, 2));
  BrowserWindow.fromWebContents(e.sender)?.close();
  if (updaterStarted) autoUpdater.setFeedURL({ provider: 'generic', url: httpBase() + '/updates/' });
  loadGame();
  return true;
});

function openSettings() {
  const w = new BrowserWindow({ width: 520, height: 260, parent: win, modal: true, title: 'Server settings', icon: ICON,
    webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  w.setMenu(null);
  w.loadFile(path.join(__dirname, 'settings.html'));
}

// Performance (16 GB PCs): GPU on even if blocklisted, cap renderer V8 heap, no throttling while the game runs.
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=1024');
app.commandLine.appendSwitch('disable-renderer-backgrounding');

app.whenReady().then(async () => {
  localPort = await serveBundled();
  win = new BrowserWindow({ width: 1600, height: 900, title: TITLE, icon: ICON, backgroundColor: '#000',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false } });
  win.on('page-title-updated', e => e.preventDefault());
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Game', submenu: [{ label: 'Server settings...', accelerator: 'F2', click: openSettings },
      { label: 'Reload game', accelerator: 'F5', click: loadGame }, { role: 'togglefullscreen' }, { role: 'toggleDevTools' }, { role: 'quit' }] }]));
  await loadGame();
  startUpdater(false);
});
app.on('window-all-closed', () => app.quit());
