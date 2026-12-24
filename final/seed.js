// seed.js - npm run seed: empties the products collection and inserts exactly P = 8 products
// Safe to run many times: deleteMany() runs first, so there are never duplicates.
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const connectDB = require('./db');
const Product = require('./models/Product');
const { P } = require('./config');

// P = (N mod 5) + 8 = (95 mod 5) + 8 = 8
const products = [
  { name: 'Galaxy S26 Ultra', price: 1299.99, category: 'Phone', image: '/images/s26-ultra.jpg', stock: 25,
    description: 'The top of the Galaxy S range, with a large Dynamic AMOLED display, a 200MP main camera and Galaxy AI built in.' },
  { name: 'Galaxy S26', price: 899.99, category: 'Phone', image: '/images/S26.jpg', stock: 4,
    description: 'A compact flagship that fits in one hand, with a bright display, a fast processor and Galaxy AI for everyday tasks.' },
  { name: 'Galaxy A57 5G', price: 449.5, category: 'Phone', image: '/images/a57.jpg', stock: 0,
    description: 'Great value 5G phone with a big battery, a smooth 120Hz screen and years of security updates.' },
  { name: 'Galaxy Z Fold8', price: 1999, category: 'Foldable', image: '/images/z-fold8.jpg', stock: 6,
    description: 'Opens into a tablet-sized screen for multitasking, with a lighter hinge and S Pen support.' },
  { name: 'Galaxy Z Flip8', price: 1099, category: 'Foldable', image: '/images/z-flip8.jpg', stock: 12,
    description: 'A pocket-sized flip phone with a large cover screen for selfies, notifications and quick replies.' },
  { name: 'Galaxy Watch8', price: 349.99, category: 'Watch', image: '/images/watch8.jpg', stock: 30,
    description: 'A slim smartwatch with health tracking, sleep coaching and Galaxy AI workout tips.' },
  { name: 'Galaxy Watch Ultra', price: 649, category: 'Watch', image: '/images/watch-ultra.jpg', stock: 3,
    description: 'Titanium case, water resistance for diving and up to 100 hours of battery for outdoor adventures.' },
  { name: 'Galaxy Watch FE', price: 199.99, category: 'Watch', image: '/images/watch-fe.jpg', stock: 15,
    description: 'The essential Galaxy Watch features, fitness tracking and notifications at a friendly price.' }
];

(async () => {
  await connectDB();
  try {
    const removed = await Product.deleteMany({});
    const inserted = await Product.insertMany(products.slice(0, P));
    console.log(`Removed ${removed.deletedCount} old products, inserted ${inserted.length} products.`);
  } catch (error) {
    console.error('Seeding failed: ' + error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
