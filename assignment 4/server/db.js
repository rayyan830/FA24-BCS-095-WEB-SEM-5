// db.js - connects to MongoDB and adds the products if the collection is empty
const { MongoClient } = require('mongodb');
const { MONGO_URL, DB_NAME } = require('./config');
const seedProducts = require('./seed-data');

const client = new MongoClient(MONGO_URL);
let db;

async function connectDB() {
  await client.connect();
  db = client.db(DB_NAME);

  // indexes: product id and user email must be unique
  await db.collection('products').createIndex({ id: 1 }, { unique: true });
  await db.collection('users').createIndex({ email: 1 }, { unique: true });

  if ((await db.collection('products').countDocuments()) === 0) {
    await db.collection('products').insertMany(seedProducts.map(p => ({ ...p })));
    console.log(`Seeded ${seedProducts.length} products into "${DB_NAME}.products"`);
  }
  console.log(`Connected to MongoDB: ${MONGO_URL}/${DB_NAME}`);
  return db;
}

const getDB = () => db;

module.exports = { connectDB, getDB, client };
