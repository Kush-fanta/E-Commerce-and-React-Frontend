import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext'; // To check if user is logged in

// 1. Create Context
const CartContext = createContext(null);

// 2. Create Provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  // 3. Fetch cart from API when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart([]); // Clear cart if user logs out
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setCart(data);
    } catch (err) {
      setError('Failed to fetch cart');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 4. Add to Cart function
  const addToCart = async (productId, quantity) => {
    if (!isAuthenticated) {
      alert('Please log in to add items to your cart.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/cart', { productId, quantity });
      setCart(data); // Update state with the new cart from API
      alert('Item added to cart!');
    } catch (err) {
      setError('Failed to add item to cart');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 5. Remove from Cart function
  const removeFromCart = async (productId) => {
    setLoading(true);
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCart(data); // Update state with the new cart
    } catch (err) {
      setError('Failed to remove item');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 6. Update Quantity function
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return; // Don't allow 0 or negative
    setLoading(true);
    try {
      const { data } = await api.put(`/cart/${productId}`, { quantity });
      setCart(data);
    } catch (err) {
      setError('Failed to update quantity');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  // 7. Clear cart (used after checkout)
  const clearCart = () => {
    setCart([]);
  };

  // 8. Calculate total
  const cartTotal = cart.reduce(
    (total, item) => total + (item.product.price * item.quantity),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount: cart.length
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 9. Custom hook to use the context
export const useCart = () => {
  return useContext(CartContext);
};