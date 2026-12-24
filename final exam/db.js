// db.js - connects to MongoDB with Mongoose using MONGO_URI from .env
const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not set. Copy .env.example to .env and fill in MONGO_URI.');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Could not connect to MongoDB at ' + uri + ' - is MongoDB running?');
    console.error('Reason: ' + error.message);
    process.exit(1);   // stop the process, the shop cannot work without the database
  }
}

module.exports = connectDB;
