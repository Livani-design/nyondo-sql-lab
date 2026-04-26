// secure.js - SECURE version using parameterised queries
// run: node secure.js

const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

// Input validation function
function validateName(name) {
    if (typeof name !== 'string') return false;
    if (name.length < 2) return false;
    if (name.includes('<') || name.includes(';')) return false;
    return true;
}

function validatePrice(price) {
    if (typeof price !== 'number') return false;
    if (price <= 0) return false;
    return true;
}

function validateUsername(username) {
    if (typeof username !== 'string') return false;
    if (username.includes(' ')) return false;
    if (username.length === 0) return false;
    return true;
}

function validatePassword(password) {
    if (typeof password !== 'string') return false;
    if (password.length < 6) return false;
    return true;
}

// SECURE search function with parameterised query
function searchProductSafe(name) {
    // Input validation
    if (!validateName(name)) {
        console.log(`Validation failed: Invalid product name "${name}"`);
        return [];
    }
   
    // SECURE: Using ? placeholder - parameterised query
    const query = `SELECT * FROM products WHERE name LIKE ?`;
    console.log(`Query: ${query} with param: %${name}%`);
    const rows = db.prepare(query).all(`%${name}%`);
    console.log(`Result:`, rows);
    console.log('');
    return rows;
}

// SECURE login function with parameterised query
function loginSafe(username, password) {
    // Input validation
    if (!validateUsername(username)) {
        console.log(`Validation failed: Invalid username "${username}"`);
        return null;
    }
    if (!validatePassword(password)) {
        console.log(`Validation failed: Password too short (minimum 6 characters)`);
        return null;
    }
   
    // SECURE: Using ? placeholders - parameterised query
    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    console.log(`Query: ${query} with params: ${username}, [HIDDEN]`);
    const row = db.prepare(query).get(username, password);
    console.log(`Result:`, row);
    console.log('');
    return row;
}

console.log('========================================');
console.log('TASK 4 & 5: Secure Version with Validation');
console.log('========================================\n');

// Test 1: Attack payload returns empty (no results)
console.log('--- Test 1: Malicious search with OR 1=1---');
console.log('Result:', searchProductSafe("' OR 1=1--"), '\n');

// Test 2: UNION attack returns empty
console.log('--- Test 2: UNION attack attempt ---');
console.log('Result:', searchProductSafe("' UNION SELECT id,username,password,role FROM users--"), '\n');

// Test 3: Login bypass with comment returns null
console.log('--- Test 3: Login bypass attempt with comment ---');
console.log('Result:', loginSafe("admin'--", "anything"), '\n');

// Test 4: Login bypass with OR returns null
console.log('--- Test 4: Login bypass with OR always true ---');
console.log('Result:', loginSafe("' OR '1'='1", "' OR '1'='1"), '\n');

console.log('========================================');
console.log('TASK 5: Input Validation Test Cases');
console.log('========================================\n');

// Validation test cases
console.log('--- Test: searchProductSafe("cement") - Should work ---');
searchProductSafe("cement");

console.log('--- Test: searchProductSafe("") - Should be rejected (too short) ---');
searchProductSafe("");

console.log('--- Test: searchProductSafe("<script>") - Should be rejected (contains <) ---');
searchProductSafe("<script>");

console.log('--- Test: loginSafe("admin", "admin123") - Should work ---');
loginSafe("admin", "admin123");

console.log('--- Test: loginSafe("admin", "ab") - Should be rejected (password too short) ---');
loginSafe("admin", "ab");

console.log('--- Test: loginSafe("ad min", "pass123") - Should be rejected (space in username) ---');
loginSafe("ad min", "pass123");

db.close();
