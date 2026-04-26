// setup.js - run: npm install better-sqlite3 then node setup.js

const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

// Create products table
db.exec(`
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL
)
`);

// Create users table
db.exec(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'attendant'
)
`);

// Insert products using transaction
const insertProduct = db.prepare('INSERT INTO products (name, description, price) VALUES (?, ?, ?)');
const insertProducts = db.transaction((rows) => {
    for (const r of rows) insertProduct.run(...r);
});

insertProducts([
    ['Cement (bag)', 'Portland cement 50kg bag', 35000],
    ['Iron Sheet 3m', 'Gauge 30 roofing sheet 3m long', 110000],
    ['Paint 5L', 'Exterior wall paint white 5L', 60000],
    ['Nails 1kg', 'Common wire nails 1kg pack', 12000],
    ['Timber 2x4', 'Pine timber plank 2x4 per metre', 25000]
]);

// Insert users (using INSERT OR IGNORE to prevent duplicates)
const insertUser = db.prepare('INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)');
const insertUsers = db.transaction((rows) => {
    for (const r of rows) insertUser.run(...r);
});

insertUsers([
    ['admin', 'admin123', 'admin'],
    ['fatuma', 'pass456', 'attendant'],
    ['wasswa', 'pass789', 'manager']
]);

// Verify products
console.log('\n=== PRODUCTS TABLE ===');
const products = db.prepare('SELECT * FROM products').all();
console.table(products);

// Verify users
console.log('\n=== USERS TABLE ===');
const users = db.prepare('SELECT * FROM users').all();
console.table(users);

console.log('\nDatabase setup complete!');
db.close();