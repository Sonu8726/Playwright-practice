const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

const DEFAULT_DB = {
  items: [
    { id: 1, name: 'Playwright Core', category: 'Testing', status: 'Active', price: 0 },
    { id: 2, name: 'API Mocking Kit', category: 'Network', status: 'Active', price: 29 },
    { id: 3, name: 'Visual Regression', category: 'Advanced', status: 'Draft', price: 49 },
  ],
  users: [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', token: 'jwt-admin-token-001' },
    { id: 2, username: 'user', password: 'user123', role: 'user', token: 'jwt-user-token-002' },
  ],
  messages: [
    { id: 1, sender: 'System', text: 'Welcome to the multi-user chat room!', timestamp: '2026-01-01T00:00:00.000Z' },
  ],
  pollCounter: 0,
};

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2));
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function resetDb() {
  writeDb(DEFAULT_DB);
  return DEFAULT_DB;
}

module.exports = { readDb, writeDb, resetDb };
