const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { startServer } = require('./server');

let mainWindow = null;
let server = null;

// The project root is one level up from electron/
const appRoot = path.join(__dirname, '..');

async function createWindow() {
    // Remove native menu bar entirely
    Menu.setApplicationMenu(null);
    // Start Express server with data stored in Electron's userData directory
    const dataDir = path.join(app.getPath('userData'), 'data');
    server = await startServer(appRoot, dataDir);

    mainWindow = new BrowserWindow({
        width: 1280,
        height: 800,
        title: 'Pretext',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.loadURL(`http://127.0.0.1:${server.port}/dashboard.html`);

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', async () => {
    if (server) {
        await server.close();
        server = null;
    }
    app.quit();
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});
