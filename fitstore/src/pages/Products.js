import React, { useState } from 'react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import './Products.css';

function Products() {
  const { addToCart } = useCart();

  const [quantities, setQuantities] = useState({});

  const increment = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrement = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  const handleAddToCart = (product) => {
    const qty = quantities[product.id] || 0;
    if (qty === 0) {
      alert('Please increase quantity before adding to cart!');
      return;
    }

    let existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];

    const existingIndex = existingCart.findIndex(
      (item) => item.productId === product.id
    );

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += qty;
    } else {
      existingCart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: qty,
        image: product.image,
      });
    }

    localStorage.setItem('cartItems', JSON.stringify(existingCart));
    addToCart({ productId: product.id, ...product, quantity: qty });
    alert('Item added to cart!');
  };

  return (
    <div className="products-section">
      <div className="container mt-5">
        <h2 className="text-center mb-4 text-white">Our Gym Products</h2>
        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="card product-card shadow-sm h-100">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text price-text">₹{product.price}</p>
                  </div>

                  <div className="quantity-controls d-flex align-items-center">
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => decrement(product.id)}
                    >
                      −
                    </button>
                    <span className="quantity-value mx-3">
                      {quantities[product.id] || 0}
                    </span>
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => increment(product.id)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn btn-primary mt-3"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
