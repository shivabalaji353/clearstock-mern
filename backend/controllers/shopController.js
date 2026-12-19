const Shop = require('../models/Shop');

// @desc    Create or update the logged-in owner's shop
// @route   POST /api/shops
const upsertShop = async (req, res, next) => {
  try {
    const { shopName, address, area, phone, location } = req.body;

    if (!shopName || !address || !area || !phone) {
      res.status(400);
      throw new Error('Please fill in all required shop details');
    }

    const shop = await Shop.findOneAndUpdate(
      { ownerId: req.user._id },
      {
        ownerId: req.user._id,
        shopName,
        address,
        area,
        phone,
        location: location || { lat: 0, lng: 0 },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json(shop);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in owner's shop
// @route   GET /api/shops/me
const getMyShop = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop) {
      return res.status(404).json({ message: 'Shop not set up yet' });
    }
    res.json(shop);
  } catch (error) {
    next(error);
  }
};

module.exports = { upsertShop, getMyShop };