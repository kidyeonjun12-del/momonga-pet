const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('deskmate', {
  setIgnore: (v) => ipcRenderer.send('set-ignore', v),
  quit: () => ipcRenderer.send('quit'),
  onMenu: (cb) => ipcRenderer.on('menu', (_e, name) => cb(name))
});
