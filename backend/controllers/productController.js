const Product = require('../models/Product');
const Shop = require('../models/Shop');

// @desc    Shop owner lists a near-expiry product
// @route   POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop) {
      res.status(400);
      throw new Error('Please set up your shop profile before listing products');
    }

    const { barcode, name, category, originalPrice, discountedPrice, quantity, expiryDate } = req.body;

    if (!barcode || !name || !originalPrice || !discountedPrice || !quantity || !expiryDate) {
      res.status(400);
      throw new Error('Please fill in all required product fields');
    }

    if (Number(discountedPrice) >= Number(originalPrice)) {
      res.status(400);
      throw new Error('Discounted price must be lower than original price');
    }

    if (Number(quantity) <= 0) {
      res.status(400);
      throw new Error('Quantity must be at least 1');
    }

    const product = await Product.create({
      shopId: shop._id,
      barcode,
      name,
      category: category || 'Groceries',
      originalPrice: Number(originalPrice),
      discountedPrice: Number(discountedPrice),
      quantity: Number(quantity),
      expiryDate,
      status: 'available',
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Buyers browse available deals (filter by area, category, maxPrice)
// @route   GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const { area, category, maxPrice } = req.query;

    const filter = { status: 'available', quantity: { $gt: 0 } };
    if (category && category !== 'All') filter.category = category;
    if (maxPrice) filter.discountedPrice = { $lte: Number(maxPrice) };

    let products = await Product.find(filter)
      .populate('shopId', 'shopName address area phone location')
      .sort({ expiryDate: 1 });

    if (area) {
      const areaLower = area.toLowerCase();
      products = products.filter(
        (p) => p.shopId && p.shopId.area.toLowerCase().includes(areaLower)
      );
    }

    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop owner views their own inventory
// @route   GET /api/products/my
const getMyProducts = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop) {
      return res.json([]);
    }
    const products = await Product.find({ shopId: shop._id }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop owner deletes a product
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop) {
      res.status(404);
      throw new Error('Shop not found');
    }

    const product = await Product.findOneAndDelete({ _id: req.params.id, shopId: shop._id });
    if (!product) {
      res.status(404);
      throw new Error('Product not found or not owned by your shop');
    }

    res.json({ message: 'Product removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createProduct, getProducts, getMyProducts, deleteProduct };