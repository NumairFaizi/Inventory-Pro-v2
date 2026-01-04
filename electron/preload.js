const { contextBridge, ipcRenderer } = require('electron');

/**
 * The Context Bridge securely exposes specific Electron APIs to the 
 * Renderer process (React) without exposing the entire Node.js environment.
 */
contextBridge.exposeInMainWorld('api', {
  /**
   * Invoke: Sends a message to the Main process and waits for a result.
   * Used for database queries: API.products.getAll(), etc.
   */
  invoke: (channel, data) => {
    // White-list of allowed channels for security
    const validChannels = [
      'get-all-products', 
      'get-product-by-sku',
      'add-product', 
      'create-bill', 
      'get-bill-history',
      'get-all-suppliers',
      'add-supplier',
      'save-file-dialog',
      'login',
      'register'
    ];
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, data);
    }
    return Promise.reject(new Error(`Unauthorized IPC channel: ${channel}`));
  },

  /**
   * On: Listens for messages sent from the Main process to React.
   * Useful for things like auto-updates or background alerts.
   */
  on: (channel, func) => {
    ipcRenderer.on(channel, (event, ...args) => func(...args));
  }
});