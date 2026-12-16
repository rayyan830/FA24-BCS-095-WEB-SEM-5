// npm run seed - empties the products collection and inserts the starting products again
const { connectDB, getDB, client } = require('./db');
const seedProducts = require('./seed-data');

(async () => {
  try {
    await connectDB();
    const products = getDB().collection('products');
    await products.deleteMany({});
    await products.insertMany(seedProducts.map(p => ({ ...p })));
    console.log(`Reset products: ${seedProducts.length} inserted.`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
})();
