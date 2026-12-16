// /api/products
const express = require('express');
const { getDB } = require('../db');

const router = express.Router();

// GET /api/products - every product in the database
router.get('/', async (req, res, next) => {
  try {
    const products = await getDB().collection('products')
      .find({}, { projection: { _id: 0 } })
      .sort({ id: 1 })
      .toArray();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id - one product
router.get('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Product id must be a positive whole number.' });
  }
  try {
    const product = await getDB().collection('products').findOne({ id }, { projection: { _id: 0 } });
    if (!product) return res.status(404).json({ error: `Product ${id} not found.` });
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
