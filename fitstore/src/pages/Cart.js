import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate
import './Cart.css';

function Cart() {
  const { cart, increment, decrement, totalPrice } = useCart();
  const navigate = useNavigate(); // ✅ Create navigate function

  return (
    <div className="cart-container">
      <div className="cart-overlay">
        <div className="container py-5 text-white">
          <h2 className="mb-4">🛒 Your Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.id} className="cart-item d-flex justify-content-between align-items-center border-bottom py-3">
                  <div className="d-flex align-items-center">
                    <img src={item.image} alt={item.name} className="cart-item-image me-3" />
                    <div>
                      <h5 className="mb-1">{item.name}</h5>
                      <p className="mb-0">₹{item.price} × {item.quantity}</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <button className="btn btn-outline-light btn-sm mx-2" onClick={() => decrement(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="btn btn-outline-light btn-sm mx-2" onClick={() => increment(item.id)}>+</button>
                  </div>
                  <div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                </div>
              ))}
              <div className="mt-4 text-end">
                <h4>Total: ₹{totalPrice}</h4>
                <button 
                  className="btn btn-success mt-2"
                  onClick={() => navigate('/checkout')} // ✅ Add navigation
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;
