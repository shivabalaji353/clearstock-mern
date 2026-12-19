const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
    },
    barcode: {
      type: String,
      required: [true, 'Please provide a barcode'],
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
    },
    category: {
      type: String,
      default: 'Groceries',
      trim: true,
    },
    originalPrice: {
      type: Number,
      required: [true, 'Please provide original price'],
      min: 1,
    },
    discountedPrice: {
      type: Number,
      required: [true, 'Please provide discounted price'],
      min: 1,
    },
    quantity: {
      type: Number,
      required: [true, 'Please provide available quantity'],
      min: 0,
    },
    expiryDate: {
      type: Date,
      required: [true, 'Please provide expiry date'],
    },
    status: {
      type: String,
      enum: ['available', 'sold_out'],
      default: 'available',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);