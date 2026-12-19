const express = require('express');
const router = express.Router();
const { upsertShop, getMyShop } = require('../controllers/shopController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', protect, authorizeRoles('shop_owner'), upsertShop);
router.get('/me', protect, authorizeRoles('shop_owner'), getMyShop);

module.exports = router;