import React, { useState } from 'react';
import './Checkout.css';

function Checkout() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    payment: 'Credit/Debit Card',
    email: '', // ✅ added email field
  });

  const [showUpiQR, setShowUpiQR] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, payment: value });
    setShowUpiQR(value === 'UPI');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    if (cartItems.length === 0) {
      alert('Cart is empty. Add items before checkout.');
      return;
    }

    if (!formData.email) {
      alert('Please enter your email.');
      return;
    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderData = {
      name: formData.name,
      address: `${formData.address}, ${formData.city} - ${formData.zip}`,
      items: cartItems,
      totalAmount,
      paymentStatus: formData.payment,
      email: formData.email,
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        alert('✅ Order Placed Successfully!');
        localStorage.removeItem('cartItems');
        localStorage.setItem('userEmail', formData.email); // ✅ save for future use (Orders page)
        setShowUpiQR(false);
        setFormData({
          name: '',
          address: '',
          city: '',
          zip: '',
          payment: 'Credit/Debit Card',
          email: '',
        });
      } else {
        alert('❌ Failed to place order.');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('❌ Error placing order. Try again later.');
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-overlay">
        <form className="checkout-card" onSubmit={handleSubmit}>
          <h2 className="mb-4">Checkout</h2>

          <div className="checkout-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkout-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkout-form-group">
            <label>Shipping Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="checkout-form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkout-form-group">
            <label>ZIP Code</label>
            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkout-form-group">
            <label>Payment Method</label>
            <select
              name="payment"
              value={formData.payment}
              onChange={handlePaymentChange}
              required
            >
              <option>Credit/Debit Card</option>
              <option>UPI</option>
              <option>Cash on Delivery</option>
            </select>
          </div>

          <button type="submit" className="checkout-button">
            Place Order
          </button>
        </form>

        {showUpiQR && (
          <div className="upi-qr-modal">
            <div className="upi-qr-content">
              <h3>Scan this UPI QR Code to pay</h3>
              <img
                src="/upi-qr.png"
                alt="UPI QR Code"
                style={{ width: '250px', margin: '20px 0' }}
              />
              <button onClick={() => setShowUpiQR(false)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkout;
