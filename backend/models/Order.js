const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, default: 'Pending' },
  email: { type: String, required: true }, // ✅ Added email
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', OrderSchema);
