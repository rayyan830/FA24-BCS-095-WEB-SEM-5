// routes/admin.js - admin login, logout and product management (create, edit, delete)
const express = require('express');
const mongoose = require('mongoose');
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

// ---------- helpers for the product form ----------

const FIELD_LABELS = { name: 'Name', price: 'Price', category: 'Category', image: 'Image', description: 'Description', stock: 'Stock' };

// take only the product fields from the form; an empty stock box means "use the default"
function readForm(body) {
  const data = {
    name: body.name,
    price: body.price,
    category: body.category,
    image: body.image,
    description: body.description
  };
  if (body.stock !== undefined && body.stock !== '') data.stock = body.stock;
  return data;
}

// every Mongoose validation message, in a form a person can read
function errorMessages(err) {
  return Object.values(err.errors).map(e =>
    e.name === 'CastError' ? `${FIELD_LABELS[e.path] || e.path} must be a number` : e.message
  );
}

function renderForm(res, status, { heading, action, values, errors }) {
  res.status(status).render('admin/form', { heading, action, values, errors, categories: Product.CATEGORIES });
}

const notFound = res => res.status(404).render('404', { message: 'Product not found' });

// ---------- create ----------

// GET /admin/products/new - empty form
router.get('/products/new', (req, res) => {
  renderForm(res, 200, { heading: 'Add a new product', action: '/admin/products', values: {}, errors: [] });
});

// POST /admin/products - create; on validation errors show the form again with status 422
router.post('/products', async (req, res) => {
  const values = readForm(req.body);
  try {
    await Product.create(values);
  } catch (err) {
    if (err instanceof mongoose.Error.ValidationError) {
      return renderForm(res, 422, { heading: 'Add a new product', action: '/admin/products', values: req.body, errors: errorMessages(err) });
    }
    throw err;    // anything else goes to the 500 error handler
  }
  req.flash('success', 'Product created');
  res.redirect('/admin/products');        // post/redirect/get
});

// ---------- edit ----------

// GET /admin/products/:id/edit - form filled with the product
router.get('/products/:id/edit', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) return notFound(res);
  const product = await Product.findById(id);
  if (!product) return notFound(res);
  renderForm(res, 200, { heading: 'Edit product', action: `/admin/products/${product._id}`, values: product, errors: [] });
});

// POST /admin/products/:id - update with findByIdAndUpdate and runValidators: true
router.post('/products/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) return notFound(res);
  const action = `/admin/products/${id}`;
  const values = readForm(req.body);

  // check the typed values first, so every error message can be shown together
  let product;
  try {
    await new Product(values).validate();
    product = await Product.findByIdAndUpdate(id, values, { runValidators: true, returnDocument: 'after' });
  } catch (err) {
    if (err instanceof mongoose.Error.ValidationError) {
      return renderForm(res, 422, { heading: 'Edit product', action, values: req.body, errors: errorMessages(err) });
    }
    throw err;
  }
  if (!product) return notFound(res);
  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
});

// ---------- delete ----------

// POST /admin/products/:id/delete
router.post('/products/:id/delete', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) return notFound(res);
  const product = await Product.findByIdAndDelete(id);
  if (!product) return notFound(res);
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
