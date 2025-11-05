import React from 'react';
import { useCart } from '../context/CartContext';

// Styles
const itemStyles = {
  display: 'flex',
  alignItems: 'center',
  padding: '1rem',
  borderBottom: '1px solid #eee',
  gap: '1rem',
};

const imgStyles = {
  width: '100px',
  height: '100px',
  objectFit: 'cover',
  borderRadius: '4px',
};

const itemInfoStyles = {
  flexGrow: 1,
};

const removeButtonStyles = {
  background: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '0.5rem 0.75rem',
  cursor: 'pointer',
  borderRadius: '4px',
};

const quantityInputStyles = {
  width: '50px',
  padding: '0.25rem',
  textAlign: 'center',
};

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity, loading } = useCart();

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value);
    if (newQuantity > 0) {
      updateQuantity(item.product._id, newQuantity);
    }
  };

  //Fallback in case product data is missing
  if (!item.product) {
    return (
      <div style={itemStyles}>
        <p>This item is no longer available.</p>
        <button 
          onClick={() => removeFromCart(item.product._id)} 
          style={removeButtonStyles}
          disabled={loading}
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div style={itemStyles}>
      <img
        src={item.product.imageUrl || 'https://via.placeholder.com/100'}
        alt={item.product.name}
        style={imgStyles}
      />
      <div style={itemInfoStyles}>
        <h4 style={{ margin: 0 }}>{item.product.name}</h4>
        <p style={{ margin: '0.25rem 0' }}>
          Price: ${item.product.price.toFixed(2)}
        </p>
      </div>
      <div>
        <label>Qty: </label>
        <input
          type="number"
          value={item.quantity}
          onChange={handleQuantityChange}
          min="1"
          style={quantityInputStyles}
          disabled={loading}
        />
      </div>
      <p style={{ minWidth: '80px', textAlign: 'right' }}>
        Total: ${(item.product.price * item.quantity).toFixed(2)}
      </p>
      <button 
        onClick={() => removeFromCart(item.product._id)} 
        style={removeButtonStyles}
        disabled={loading}
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;