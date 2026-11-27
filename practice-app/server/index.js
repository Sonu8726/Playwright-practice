const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const { readDb, writeDb, resetDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Reset DB for clean test runs
app.post('/api/db/reset', (req, res) => {
  const db = resetDb();
  res.json({ ok: true, itemsCount: db.items.length });
});

// CRUD: Items (Questions 64, 65, 66, 67)
app.get('/api/items', (req, res) => {
  const db = readDb();
  res.json(db.items);
});

app.post('/api/items', (req, res) => {
  const db = readDb();
  const { name, category = 'General', status = 'Active', price = 0 } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const nextId = db.items.length ? Math.max(...db.items.map((i) => i.id)) + 1 : 1;
  const newItem = { id: nextId, name, category, status, price: Number(price) };
  db.items.push(newItem);
  writeDb(db);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  db.items[idx] = { id, ...req.body };
  writeDb(db);
  res.json(db.items[idx]);
});

app.patch('/api/items/:id', (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  db.items[idx] = { ...db.items[idx], ...req.body };
  writeDb(db);
  res.json(db.items[idx]);
});

app.delete('/api/items/:id', (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  const [deleted] = db.items.splice(idx, 1);
  writeDb(db);
  res.json({ deleted });
});

// Auth endpoints (Questions 61, 71-79)
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDb();
  const user = db.users.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.cookie('auth_token', user.token, { httpOnly: false, path: '/' });
  res.json({ token: user.token, username: user.username, role: user.role });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const token = bearerToken || req.cookies.auth_token;
  const db = readDb();
  const user = db.users.find((u) => u.token === token);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  res.json({ username: user.username, role: user.role });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('auth_token', { path: '/' });
  res.json({ ok: true });
});

// File upload (Questions 25, 26, 27)
app.post('/api/upload', upload.array('files', 10), (req, res) => {
  const files = (req.files || []).map((f) => ({
    originalname: f.originalname,
    size: f.size,
    mimetype: f.mimetype,
  }));
  res.json({ uploaded: files });
});

// File downloads (Questions 68, 69)
app.get('/api/download/csv', (req, res) => {
  const db = readDb();
  const header = 'id,name,category,status,price\n';
  const rows = db.items.map((i) => `${i.id},"${i.name}",${i.category},${i.status},${i.price}`).join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="items-export.csv"');
  res.send(header + rows + '\n');
});

app.get('/api/download/json', (req, res) => {
  const db = readDb();
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename="items-export.json"');
  res.send(JSON.stringify(db.items, null, 2));
});

// Slow endpoint & Polling endpoint (Questions 51, 52, 53, 54, 70)
app.get('/api/slow', (req, res) => {
  const delay = Math.min(Number(req.query.delay || 1500), 10000);
  setTimeout(() => {
    res.json({ delayedMs: delay, message: 'Slow response completed' });
  }, delay);
});

app.get('/api/poll-status', (req, res) => {
  const db = readDb();
  if (req.query.reset === 'true') {
    db.pollCounter = 0;
    writeDb(db);
    return res.json({ status: 'pending', count: 0 });
  }
  db.pollCounter += 1;
  writeDb(db);
  const status = db.pollCounter >= 3 ? 'ready' : 'pending';
  res.json({ status, count: db.pollCounter });
});

// Multi-user chat (Question 80)
app.get('/api/chat', (req, res) => {
  const db = readDb();
  res.json(db.messages);
});

app.post('/api/chat', (req, res) => {
  const { sender = 'Anonymous', text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });
  const db = readDb();
  const msg = {
    id: db.messages.length ? Math.max(...db.messages.map((m) => m.id)) + 1 : 1,
    sender,
    text,
    timestamp: new Date().toISOString(),
  };
  db.messages.push(msg);
  writeDb(db);
  res.status(201).json(msg);
});

// Analytics endpoint for route.abort() testing (Question 56)
app.post('/api/analytics', (req, res) => {
  res.json({ tracked: true });
});

// Q111-Q113: EP, BVA & Decision Table endpoint
app.post('/api/discount', (req, res) => {
  const { age, isMember } = req.body;
  if (typeof age !== 'number' || age < 0 || age > 120) {
    return res.status(400).json({ error: 'Invalid age partition' });
  }
  let discount = 0;
  if (age >= 60 && isMember) discount = 30;
  else if (age >= 60 || isMember) discount = 15;
  res.json({ age, isMember: !!isMember, discount });
});

// Q114: State Transition endpoint
const VALID_TRANSITIONS = {
  Draft: ['Submitted'],
  Submitted: ['Approved', 'Rejected'],
  Approved: [],
  Rejected: ['Draft'],
};
app.post('/api/workflow/transition', (req, res) => {
  const { from, to } = req.body;
  const allowed = VALID_TRANSITIONS[from] || [];
  if (!allowed.includes(to)) {
    return res.status(409).json({ error: `Invalid transition: ${from} -> ${to}` });
  }
  res.json({ state: to });
});

// Q135: Sliding Window Rate Limit endpoint (max 3 requests per 5s)
let requestTimestamps = [];
app.get('/api/rate-limit', (req, res) => {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter((t) => now - t < 5000);
  if (requestTimestamps.length >= 3) {
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }
  requestTimestamps.push(now);
  res.json({ ok: true, count: requestTimestamps.length });
});

app.listen(PORT, () => {
  console.log(`Practice backend running at http://localhost:${PORT}`);
});
