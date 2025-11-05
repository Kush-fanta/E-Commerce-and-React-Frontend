import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

// Styles
const cartPageStyles = {
  maxWidth: '900px',
  margin: '2rem auto',
};

const cartSummaryStyles = {
  padding: '1rem',
  border: '1px solid #ccc',
  borderRadius: '8px',
  background: '#f9f9f9',
  marginTop: '1.5rem',
  textAlign: 'right',
};

const totalStyles = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  margin: '0.5rem 0',
};

const checkoutButtonStyles = {
  padding: '0.75rem 1.5rem',
  fontSize: '1.2rem',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const CartPage = () => {
  const { cart, cartTotal, clearCart, loading } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (window.confirm('Are you sure you want to place this order?')) {
      try {
        // This hits the POST /api/orders endpoint
        const { data } = await api.post('/orders'); 
        
        // On success, clear the local cart and redirect to orders page
        clearCart();
        alert('Order placed successfully!');
        navigate('/orders'); // Redirect to order history
        
      } catch (err) {
        console.error('Checkout failed:', err);
        alert('Failed to place order. Please try again.');
      }
    }
  };

  if (loading && cart.length === 0) {
    return <p style={{ textAlign: 'center' }}>Loading your cart...</p>;
  }

  if (cart.length === 0) {
    return <h2 style={{ textAlign: 'center' }}>Your cart is empty.</h2>;
  }

  return (
    <div style={cartPageStyles}>
      <h2>Your Shopping Cart</h2>
      <div>
        {cart.map((item) => (
          <CartItem key={item.product._id} item={item} />
        ))}
      </div>
      <div style={cartSummaryStyles}>
        <p style={totalStyles}>
          Subtotal ({cart.length} items): ${cartTotal.toFixed(2)}
        </p>
        <button 
          style={checkoutButtonStyles} 
          onClick={handleCheckout}
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Proceed to Checkout'}
        </button>
      </div>
    </div>
  );
};

export default CartPage;