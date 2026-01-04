const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');

// Store database in User Data folder so it survives app updates
const dbPath = path.join(app.getPath('userData'), 'inventory_v2.db');
const db = new Database(dbPath);

const initDatabase = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT DEFAULT 'staff'
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sku TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT,
      price REAL DEFAULT 0,
      quantity INTEGER DEFAULT 0,
      minThreshold INTEGER DEFAULT 5,
      supplierId INTEGER
    );

    CREATE TABLE IF NOT EXISTS suppliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      gstin TEXT,
      contact_person TEXT,
      email TEXT,
      phone TEXT,
      payment_terms TEXT
    );

    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT,
      subtotal REAL,
      taxAmount REAL,
      discount REAL,
      finalTotal REAL,
      paymentMethod TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  
  console.log("Database initialized at:", dbPath);
};

module.exports = { db, initDatabase };