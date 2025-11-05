const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getCart);

router.post('/', addToCart);

router.put('/:productId', updateCartItemQuantity);

router.delete('/:productId', removeFromCart);

module.exports = router;