// Preload script — security best practice
// contextIsolation is enabled, no Node APIs are exposed to the renderer
const { contextBridge } = require('electron');

// Expose a minimal API if needed in the future
contextBridge.exposeInMainWorld('pretext', {
    isElectron: true
});
