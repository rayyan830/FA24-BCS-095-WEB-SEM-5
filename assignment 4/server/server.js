// Assignment 4 - Samsung Shop REST API
// Express + MongoDB. Also serves the frontend (../client) so pages and API share one address.
const express = require('express');
const path = require('path');
const { PORT } = require('./config');
const { connectDB } = require('./db');
const requestLogger = require('./middleware/logger');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');

const app = express();

app.use(requestLogger);          // custom middleware: logs every request
app.use(express.json());         // reads JSON request bodies

// REST API
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);   // protected by requireAuth inside the router

// unknown API route -> 404 in JSON
app.use('/api', (req, res) => res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` }));

// frontend pages (index.html, cart.html, login.html, ...)
app.use(express.static(path.join(__dirname, '..', 'client')));

// error handler: bad JSON -> 400, anything else -> 500
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Request body is not valid JSON.' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Samsung Shop running at http://localhost:${PORT}`));
  })
  .catch(error => {
    console.error('Could not connect to MongoDB. Is it running on ' + require('./config').MONGO_URL + '?');
    console.error(error.message);
    process.exit(1);
  });
