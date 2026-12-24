// routes/admin.js - admin login, logout and product list
const express = require('express');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// GET /admin/login - the login form (the only admin page that is open to everyone)
router.get('/login', (req, res) => {
  if (req.session.isAdmin) return res.redirect('/admin/products');
  res.render('admin/login', { error: null });
});

// POST /admin/login - compare the password with ADMIN_PASSWORD from .env
router.post('/login', (req, res, next) => {
  const password = req.body.password || '';
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render('admin/login', { error: 'Wrong password. Please try again.' });
  }
  // new session id after login (protects against session fixation)
  req.session.regenerate(err => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect('/admin/products');
  });
});

// every route below this line needs the admin to be logged in
router.use(requireAdmin);

// POST /admin/logout - destroy the session on the server
router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

// GET /admin - go to the product list
router.get('/', (req, res) => res.redirect('/admin/products'));

// GET /admin/products - all products in a table
router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/products', { products });
});

module.exports = router;
