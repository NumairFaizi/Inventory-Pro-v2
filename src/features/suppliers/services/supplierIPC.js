const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');

// Initialize database connection
const dbPath = path.join(app.getPath('userData'), 'inventory_v2.db');
const db = new Database(dbPath);

const SupplierService = {
  /**
   * Fetch all suppliers with a summary of their active POs
   */
  getAllSuppliers: () => {
    const query = `
      SELECT s.*, 
      (SELECT COUNT(*) FROM purchase_orders WHERE supplier_id = s.id AND status = 'Pending') as active_orders
      FROM suppliers s
    `;
    return db.prepare(query).all();
  },

  /**
   * Add a new supplier
   */
  addSupplier: (data) => {
    const stmt = db.prepare(`
      INSERT INTO suppliers (name, contact_person, email, phone, gstin, payment_terms)
      VALUES (@name, @contactPerson, @email, @phone, @gstin, @paymentTerms)
    `);
    const info = stmt.run(data);
    return { success: true, id: info.lastInsertRowid };
  },

  /**
   * Create a Purchase Order (Transactional)
   * This ensures that the PO and the Line Items are saved together.
   */
  createPurchaseOrder: (supplierId, items, totalCost) => {
    const transaction = db.transaction((poData) => {
      // 1. Insert the Header
      const poStmt = db.prepare(`
        INSERT INTO purchase_orders (supplier_id, total_cost, status, created_at)
        VALUES (?, ?, 'Pending', CURRENT_TIMESTAMP)
      `);
      const po = poStmt.run(poData.supplierId, poData.totalCost);
      const poId = po.lastInsertRowid;

      // 2. Insert the Items
      const itemStmt = db.prepare(`
        INSERT INTO po_items (po_id, product_id, quantity, unit_cost)
        VALUES (?, ?, ?, ?)
      `);

      for (const item of poData.items) {
        itemStmt.run(poId, item.productId, item.qty, item.cost);
      }

      return poId;
    });

    try {
      const id = transaction({ supplierId, items, totalCost });
      return { success: true, id };
    } catch (error) {
      console.error("PO Transaction Failed:", error);
      return { success: false, error: error.message };
    }
  }
};

module.exports = SupplierService;