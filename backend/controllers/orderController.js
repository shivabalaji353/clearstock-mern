const crypto = require('crypto');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Shop = require('../models/Shop');

// @desc    Buyer sends a request for a product
// @route   POST /api/orders
const createOrder = async (req, res, next) => {
  try {
    const { productId, quantityRequested } = req.body;
    const qty = Number(quantityRequested);

    if (!productId || !qty || qty < 1) {
      res.status(400);
      throw new Error('Please provide a valid product and quantity');
    }

    const product = await Product.findById(productId);
    if (!product || product.status !== 'available') {
      res.status(404);
      throw new Error('Product is not available');
    }

    if (qty > product.quantity) {
      res.status(400);
      throw new Error('Only ' + product.quantity + ' unit(s) available');
    }

    const order = await Order.create({
      productId: product._id,
      shopId: product.shopId,
      buyerId: req.user._id,
      quantityRequested: qty,
      totalPrice: qty * product.discountedPrice,
      status: 'pending',
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Buyer views their orders & QR codes
// @route   GET /api/orders/buyer
const getBuyerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ buyerId: req.user._id })
      .populate('productId', 'name discountedPrice originalPrice expiryDate barcode')
      .populate('shopId', 'shopName address area phone')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop owner views incoming orders
// @route   GET /api/orders/shop
const getShopOrders = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop) {
      return res.json([]);
    }

    const orders = await Order.find({ shopId: shop._id })
      .populate('productId', 'name discountedPrice quantity')
      .populate('buyerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop accepts order -> generates QR token & reserves stock
// @route   PATCH /api/orders/:id/accept
const acceptOrder = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    const order = await Order.findOne({ _id: req.params.id, shopId: shop._id });

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    if (order.status !== 'pending') {
      res.status(400);
      throw new Error('Order is already ' + order.status);
    }

    const product = await Product.findById(order.productId);
    if (!product || product.quantity < order.quantityRequested) {
      res.status(400);
      throw new Error('Not enough stock remaining to accept this order');
    }

    // Reserve stock
    product.quantity -= order.quantityRequested;
    if (product.quantity === 0) {
      product.status = 'sold_out';
    }
    await product.save();

    // Generate unique QR token
    order.status = 'accepted';
    order.qrToken = 'CS-' + crypto.randomBytes(6).toString('hex').toUpperCase();
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop rejects order
// @route   PATCH /api/orders/:id/reject
const rejectOrder = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    const order = await Order.findOne({ _id: req.params.id, shopId: shop._id });

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    if (order.status !== 'pending') {
      res.status(400);
      throw new Error('Order is already ' + order.status);
    }

    order.status = 'rejected';
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Buyer completes simulated in-app payment
// @route   PATCH /api/orders/:id/pay
const payOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, buyerId: req.user._id });

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    if (order.status !== 'accepted') {
      res.status(400);
      throw new Error('Order must be accepted by the shop before payment');
    }

    order.status = 'paid';
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Shop verifies QR token -> marks order completed
// @route   POST /api/orders/verify-qr
const verifyQR = async (req, res, next) => {
  try {
    const { qrToken } = req.body;
    if (!qrToken) {
      res.status(400);
      throw new Error('Please provide a QR token');
    }

    const shop = await Shop.findOne({ ownerId: req.user._id });
    const order = await Order.findOne({ qrToken: qrToken.trim(), shopId: shop._id })
      .populate('productId', 'name')
      .populate('buyerId', 'name');

    if (!order) {
      res.status(404);
      throw new Error('Invalid QR code for your shop');
    }
    if (order.status === 'completed') {
      res.status(400);
      throw new Error('This order has already been picked up');
    }
    if (order.status !== 'paid') {
      res.status(400);
      throw new Error('Buyer must complete payment before pickup');
    }

    order.status = 'completed';
    await order.save();

    res.json({ message: 'Pickup verified! Order completed.', order });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getBuyerOrders,
  getShopOrders,
  acceptOrder,
  rejectOrder,
  payOrder,
  verifyQR,
};