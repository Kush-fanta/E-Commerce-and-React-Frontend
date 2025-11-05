import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Product = ({ product }) => {
  const { addToCart, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please log in to add items to your cart.');
      navigate('/login');
    } else {
      addToCart(product._id, 1);
    }
  };

  return (
    <div className="product-card">
      <img
        src={product.imageUrl || 'https://via.placeholder.com/300x220'}
        alt={product.name}
        className="product-image"
      />
      {/* This new div helps with flexbox layout */}
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button
          onClick={handleAddToCart}
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default Product;