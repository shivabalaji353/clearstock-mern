const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getMyProducts,
  deleteProduct,
} = require('../controllers/productController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/', getProducts);
router.get('/my', protect, authorizeRoles('shop_owner'), getMyProducts);
router.post('/', protect, authorizeRoles('shop_owner'), createProduct);
router.delete('/:id', protect, authorizeRoles('shop_owner'), deleteProduct);

module.exports = router;