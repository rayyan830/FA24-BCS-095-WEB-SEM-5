// /api/orders - only logged-in users (requireAuth runs first)
const express = require('express');
const { ObjectId } = require('mongodb');
const { getDB } = require('../db');
const requireAuth = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

const PHONE_REGEX = /^03\d{2}-?\d{7}$/;

// POST /api/orders  { items: [{ id, qty }], shipping: { fullname, email, phone, address, city } }
router.post('/', async (req, res, next) => {
  const { items, shipping = {} } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'The cart is empty.' });
  }
  if (items.some(i => !Number.isInteger(i.id) || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 10)) {
    return res.status(400).json({ error: 'Every item needs a product id and a quantity from 1 to 10.' });
  }
  if (!shipping.fullname || !shipping.address || !shipping.city || !PHONE_REGEX.test(shipping.phone || '')) {
    return res.status(400).json({ error: 'Full name, a valid phone (03XX-XXXXXXX), address and city are required.' });
  }

  try {
    const db = getDB();
    // prices always come from the database, never from the browser
    const ids = items.map(i => i.id);
    const products = await db.collection('products').find({ id: { $in: ids } }).toArray();
    const missing = ids.filter(id => !products.some(p => p.id === id));
    if (missing.length) return res.status(400).json({ error: `Unknown product id(s): ${missing.join(', ')}` });

    const orderItems = items.map(i => {
      const p = products.find(prod => prod.id === i.id);
      return { productId: p.id, name: p.name, price: p.price, qty: i.qty, lineTotal: p.price * i.qty };
    });
    const total = orderItems.reduce((sum, i) => sum + i.lineTotal, 0);

    const order = {
      userId: new ObjectId(req.user.id),
      userEmail: req.user.email,
      items: orderItems,
      total,
      shipping: {
        fullname: String(shipping.fullname).trim(),
        email: String(shipping.email || req.user.email).trim(),
        phone: String(shipping.phone).trim(),
        address: String(shipping.address).trim(),
        city: String(shipping.city).trim()
      },
      status: 'placed',
      createdAt: new Date()
    };
    const result = await db.collection('orders').insertOne(order);
    res.status(201).json({ message: 'Order placed.', orderId: result.insertedId, total, items: orderItems });
  } catch (error) {
    next(error);
  }
});

// GET /api/orders - the logged-in user's own orders (newest first)
router.get('/', async (req, res, next) => {
  try {
    const orders = await getDB().collection('orders')
      .find({ userId: new ObjectId(req.user.id) }, { projection: { userId: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
