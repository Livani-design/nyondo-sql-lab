// queries.js - Task 2: Run all 7 queries
// run: node queries.js

const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

console.log('========================================');
console.log('TASK 2: Database Queries');
console.log('========================================\n');

// Query A: SELECT all products
console.log('--- Query A: SELECT * FROM products ---');
const queryA = db.prepare('SELECT * FROM products').all();
console.table(queryA);
console.log('\n');

// Query B: SELECT name and price of all products
console.log('--- Query B: SELECT name, price FROM products ---');
const queryB = db.prepare('SELECT name, price FROM products').all();
console.table(queryB);
console.log('\n');

// Query C: SELECT products cheaper than 50000 UGX
console.log('--- Query C: SELECT * FROM products WHERE price < 50000 ---');
const queryC = db.prepare('SELECT * FROM products WHERE price < 50000').all();
console.table(queryC);
console.log('\n');

// Query D: SELECT products with 'Sheet' in name
console.log('--- Query D: SELECT * FROM products WHERE name LIKE "%Sheet%" ---');
const queryD = db.prepare('SELECT * FROM products WHERE name LIKE ?').all('%Sheet%');
console.table(queryD);
console.log('\n');

// Query E: Count total number of products
console.log('--- Query E: SELECT COUNT(*) as total_products FROM products ---');
const queryE = db.prepare('SELECT COUNT(*) as total_products FROM products').get();
console.table([queryE]);
console.log('\n');

// Query F: SELECT average price of all products
console.log('--- Query F: SELECT AVG(price) as average_price FROM products ---');
const queryF = db.prepare('SELECT AVG(price) as average_price FROM products').get();
console.table([queryF]);
console.log('\n');

// Query G: SELECT all users (admin only)
console.log('--- Query G: SELECT id, username, role FROM users ---');
const queryG = db.prepare('SELECT id, username, role FROM users').all();
console.table(queryG);

console.log('\nAll 7 queries completed successfully!');
db.close();