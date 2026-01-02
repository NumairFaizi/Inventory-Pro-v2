import invoke from './db';

export const API = {
  // --- Inventory & Products ---
  products: {
    getAll: () => invoke('get-all-products'),
    getById: (id) => invoke('get-product-by-id', id),
    add: (productData) => invoke('add-product', productData),
    update: (id, data) => invoke('update-product', { id, ...data }),
    delete: (id) => invoke('delete-product', id),
    updateStock: (id, newQty) => invoke('adjust-stock', { id, newQty }),
  },

  // --- Sales & Billing ---
  sales: {
    createInvoice: (billData) => invoke('create-bill', billData),
    getHistory: () => invoke('get-bill-history'),
    getDailyStats: () => invoke('get-daily-sales-performance'),
  },

  // --- Suppliers ---
  suppliers: {
    getAll: () => invoke('get-all-suppliers'),
    add: (supplierData) => invoke('add-supplier', supplierData),
  },

  // --- Financial/Ledger ---
  ledger: {
    getReport: (dateRange) => invoke('generate-ledger-report', dateRange),
    backup: () => invoke('backup-database'),
  }
};