import React, { useState, useEffect } from 'react';
import api from '../services/api';

// Styles
const pageStyles = {
  maxWidth: '900px',
  margin: '2rem auto',
};

const orderCardStyles = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1.5rem',
  marginBottom: '1.5rem',
  backgroundColor: '#f9f9f9',
};

const orderHeaderStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '1px solid #ccc',
  paddingBottom: '1rem',
  marginBottom: '1rem',
};

const totalStyles = {
  fontSize: '1.2rem',
  fontWeight: 'bold',
};

const statusStyles = {
  fontWeight: 'bold',
  padding: '0.25rem 0.5rem',
  borderRadius: '4px',
  backgroundColor: '#ffc107', // Yellow for 'Pending'
  color: '#333',
};

const itemListStyles = {
  listStyle: 'none',
  paddingLeft: 0,
};

const itemStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '0.5rem 0',
  borderBottom: '1px solid #eee',
};

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/orders');
        setOrders(data); // API should return most recent first
      } catch (err) {
        setError('Failed to fetch order history.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading your orders...</p>;
  }

  if (error) {
    return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;
  }

  if (orders.length === 0) {
    return <h2 style={{ textAlign: 'center' }}>You have no past orders.</h2>;
  }

  return (
    <div style={pageStyles}>
      <h2>Your Order History</h2>
      {orders.map((order) => (
        <div key={order._id} style={orderCardStyles}>
          <div style={orderHeaderStyles}>
            <div>
              <h4 style={{ margin: 0 }}>
                Order Placed
              </h4>
              <p style={{ margin: 0, color: '#555' }}>
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Total</h4>
              <p style={{ ...totalStyles, margin: 0 }}>
                ${order.totalAmount.toFixed(2)}
              </p>
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Status</h4>
              <p style={{ ...statusStyles, margin: '0.25rem 0 0' }}>
                {order.status}
              </p>
            </div>
          </div>

          <h5 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Items in this order:</h5>
          <ul style={itemListStyles}>
            {order.items.map((item) => (
              <li key={item.product} style={itemStyles}>
                <span>
                  {item.name} (x {item.quantity})
                </span>
                <span>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default OrderHistoryPage;