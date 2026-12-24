// routes/shop.js - public shop pages
const express = require('express');
const router = express.Router();

// GET / - home page
router.get('/', (req, res) => {
  res.render('index');
});

// GET /products/:id - product page
router.get('/products/:id', (req, res) => {
  res.render('product');
});

module.exports = router;
