const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST route: Place an order
router.post('/', async (req, res) => {
  try {
    const { name, address, items, totalAmount, paymentStatus, email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const newOrder = new Order({
      name,
      address,
      items,
      totalAmount,
      paymentStatus,
      email,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error('Error placing order:', err);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

// GET route: Get all orders for a specific user
router.get('/', async (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ message: 'Email query param is required' });
  }

  try {
    const orders = await Order.find({ email });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

module.exports = router;
