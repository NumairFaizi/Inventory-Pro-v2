const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { initDatabase } = require('./database/schema');
// Import your service handlers
const SupplierService = require('./services/supplierIPC'); 

function createWindow() {
  // Initialize SQLite tables on startup
  initDatabase();

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // Point to the preload script we just created
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  // For development (Vite)
  win.loadURL('http://localhost:5173');
}

// Example IPC Registration
ipcMain.handle('get-all-suppliers', async () => {
  return SupplierService.getAllSuppliers();
});

app.whenReady().then(createWindow);