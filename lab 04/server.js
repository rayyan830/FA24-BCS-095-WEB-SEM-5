// Lab 4 - Your first API endpoint
// A minimal Express server with exactly one API route: GET /api/products
const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

// hardcoded products (5+), same Samsung reference site as Assignment 2
const products = [
  { id: 1, name: 'Galaxy S26 Ultra', category: 'Phone', price: 1299 },
  { id: 2, name: 'Galaxy S26', category: 'Phone', price: 899 },
  { id: 3, name: 'Galaxy Z Fold8', category: 'Phone', price: 1999 },
  { id: 4, name: 'Galaxy Z Flip8', category: 'Phone', price: 1099 },
  { id: 5, name: 'Galaxy A57 5G', category: 'Phone', price: 449 },
  { id: 6, name: 'Galaxy Watch8', category: 'Watch', price: 349 }
];

// the one API route: returns the array as JSON with status 200
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

// serves the fetching page (public/index.html) at http://localhost:3000
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Lab 4 server running at http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api/products`);
});
