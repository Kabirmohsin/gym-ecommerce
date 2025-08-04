import React, { useEffect, useState } from 'react';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const email = localStorage.getItem('email');
        if (!email) {
          console.error('User email not found in localStorage');
          setOrders([]);
          return;
        }

        const res = await fetch(`http://localhost:5000/api/orders?email=${email}`);
        const data = await res.json();
        console.log('Orders fetched:', data);

        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data.orders && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        setOrders([]);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="orders-container">
      <div className="orders-content">
        <h2>Your Orders</h2>
        {orders.length > 0 ? (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <h4>Order ID: {order._id}</h4>
              <p><b>Name:</b> {order.name}</p>
              <p><b>Address:</b> {order.address}</p>
              <p><b>Total Amount:</b> ₹{order.totalAmount}</p>
              <p><b>Payment Status:</b> {order.paymentStatus}</p>
              <p><b>Ordered At:</b> {new Date(order.createdAt).toLocaleString()}</p>
              <h5>Items:</h5>
              <ul>
                {order.items.map(item => (
                  <li key={item.productId}>
                    {item.name} - Qty: {item.quantity} - Price: ₹{item.price}
                  </li>
                ))}
              </ul>
              <p className="order-status">Status: Delivered Soon</p>
            </div>
          ))
        ) : (
          <p>No orders found.</p>
        )}
      </div>
    </div>
  );
}

export default Orders;
