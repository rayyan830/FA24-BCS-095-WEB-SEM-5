// routes/shop.js - public shop pages (home page and product page)
const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

// GET / - home page: every product from MongoDB, shown as cards by a loop in views/index.ejs
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('index', { products });
});

// GET /products/:id - one product, loaded with findById
router.get('/products/:id', async (req, res) => {
  const { id } = req.params;
  // "abc" is not a valid ObjectId: show the 404 page instead of a raw Mongoose CastError
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(404).render('404', { message: 'Product not found' });
  }
  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).render('404', { message: 'Product not found' });
  }
  // "You may also like": up to 4 other products from the same category
  const related = await Product.find({ category: product.category, _id: { $ne: product._id } }).limit(4);
  res.render('product', { product, related });
});

module.exports = router;
