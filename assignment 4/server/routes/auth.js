// /api/auth - register and login
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDB } = require('../db');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config');

const router = express.Router();
const EMAIL_REGEX = /^[\w.+-]+@[A-Za-z\d-]+(\.[A-Za-z\d-]+)*\.[A-Za-z]{2,}$/;

function makeToken(user) {
  return jwt.sign({ sub: user._id.toString(), name: user.name, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// POST /api/auth/register  { name, email, password }
router.post('/register', async (req, res, next) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  if (name.length < 3) return res.status(400).json({ error: 'Name must be at least 3 characters.' });
  if (!EMAIL_REGEX.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });

  try {
    const users = getDB().collection('users');
    if (await users.findOne({ email })) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);   // never store the plain password
    const result = await users.insertOne({ name, email, passwordHash, createdAt: new Date() });
    const user = { _id: result.insertedId, name, email };
    res.status(201).json({ message: 'Account created.', token: makeToken(user), user: { name, email } });
  } catch (error) {
    next(error);
  }
});

// POST /api/auth/login  { email, password }
router.post('/login', async (req, res, next) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

  try {
    const user = await getDB().collection('users').findOne({ email });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return res.status(401).json({ error: 'Wrong email or password.' });
    res.status(200).json({ message: 'Logged in.', token: makeToken(user), user: { name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
