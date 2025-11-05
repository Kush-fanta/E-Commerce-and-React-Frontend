const Order = require('../models/Order');
const User = require('../models/User');

const createOrder = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.product');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { cart } = user;
    if (cart.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    const orderItems = cart.map((item) => {
      if (!item.product) {
        throw new Error('Product details missing from cart item.');
      }
      
      const itemTotal = item.product.price * item.quantity;
      totalAmount += itemTotal;
      return {
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      };
    });

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalAmount: totalAmount,
    });

    const createdOrder = await order.save();

    user.cart = [];
    await user.save();


    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: `Error creating order: ${error.message}` });
  }
};


const getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrderHistory };