const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();

require('dotenv').config();
const { query } = require('../db');

// Simple user table (created by init SQL). Seeded by init script.
// In case table doesn't exist, this will fail; that is expected until you run init.sql.

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'username and password are required' });
    }

    const rows = await query('SELECT id, username, passwordHash FROM users WHERE username = ?', [username]);
    const user = rows[0];
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    req.session.user = { id: user.id, username: user.username };
    return res.json({ message: 'Logged in' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' });
  });
});

router.get('/me', (req, res) => {
  if (!req.session || !req.session.user) return res.status(200).json({ user: null });
  res.json({ user: req.session.user });
});

module.exports = router;

