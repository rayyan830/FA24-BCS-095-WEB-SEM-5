// app.js - starts the Samsung Shop server (Express + EJS)
require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const connectDB = require('./db');

const shopRoutes = require('./routes/shop');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS, images and other static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// shop pages
app.use('/', shopRoutes);

// connect to MongoDB first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Samsung Shop running at http://localhost:${PORT}`));
});
