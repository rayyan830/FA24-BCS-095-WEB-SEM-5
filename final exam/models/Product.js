// models/Product.js - one product of the Samsung Shop
const mongoose = require('mongoose');

const CATEGORIES = ['Phone', 'Foldable', 'Watch', 'Tablet'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be below 0']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') }
    },
    image: { type: String, trim: true },
    description: { type: String, trim: true },
    stock: { type: Number, min: [0, 'Stock cannot be below 0'], default: 10 }
  },
  { timestamps: true }   // adds createdAt and updatedAt
);

const Product = mongoose.model('Product', productSchema);
Product.CATEGORIES = CATEGORIES;

module.exports = Product;
