const express = require('express');
const router = express.Router();
const {
  createOrder,
  getBuyerOrders,
  getShopOrders,
  acceptOrder,
  rejectOrder,
  payOrder,
  verifyQR,
} = require('../controllers/orderController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', protect, authorizeRoles('buyer'), createOrder);
router.get('/buyer', protect, authorizeRoles('buyer'), getBuyerOrders);
router.get('/shop', protect, authorizeRoles('shop_owner'), getShopOrders);
router.patch('/:id/accept', protect, authorizeRoles('shop_owner'), acceptOrder);
router.patch('/:id/reject', protect, authorizeRoles('shop_owner'), rejectOrder);
router.patch('/:id/pay', protect, authorizeRoles('buyer'), payOrder);
router.post('/verify-qr', protect, authorizeRoles('shop_owner'), verifyQR);

module.exports = router;