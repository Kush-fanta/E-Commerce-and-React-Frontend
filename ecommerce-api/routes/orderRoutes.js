const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderHistory,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createOrder);

router.get('/', getOrderHistory);

module.exports = router;