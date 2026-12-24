// routes/shop.js - public shop pages (home page with search/filter/sort/pagination, and product page)
const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { S, L } = require('../config');

const router = express.Router();

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 }
};

// escape special regex characters, so a search for "(" or "*" cannot crash the server
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// a query value can be an array (?q=a&q=b), so always take one plain string
const one = value => (Array.isArray(value) ? value[0] : value || '').toString().trim();

// GET /?q=&category=&sort=&page=  - everything is done by MongoDB through Mongoose queries
router.get('/', async (req, res) => {
  const q = one(req.query.q);
  const category = one(req.query.category);
  const sort = SORTS[one(req.query.sort)] ? one(req.query.sort) : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };   // case-insensitive name search
  if (category) filter.category = category;

  const totalAll = await Product.countDocuments();          // whole collection
  const total = await Product.countDocuments(filter);       // Y = products that match
  const totalPages = Math.max(1, Math.ceil(total / S));

  // a page that is 0, negative, not a number or past the last page falls back to a valid page
  let page = parseInt(one(req.query.page), 10);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * S)
    .limit(S);

  const categories = (await Product.distinct('category')).sort();

  // link to another page that keeps the current q, category and sort
  const pageUrl = n => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    params.set('sort', sort);
    params.set('page', n);
    return '/?' + params.toString();
  };

  res.render('index', { products, q, category, sort, categories, page, totalPages, total, totalAll, pageUrl, L });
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
  res.render('product', { product, related, L });
});

module.exports = router;
