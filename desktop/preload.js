const { contextBridge, ipcRenderer } = require('electron');
const url = ipcRenderer.sendSync('get-server-url');
contextBridge.exposeInMainWorld('KACHI_SERVER', url);
contextBridge.exposeInMainWorld('kachiDesktop', { save: u => ipcRenderer.invoke('save-server-url', u) });
