import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        E-Commerce
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/" className="nav-link">
            Products
          </Link>
        </li>
        {isAuthenticated ? (
          <>
            <li>
              <Link to="/cart" className="nav-link">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/orders" className="nav-link">
                Orders
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="nav-link nav-button">
                Logout
              </button>
            </li>
            <li className="nav-link">{user.email}</li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login" className="nav-link">
                Login
              </Link>
            </li>
            <li>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;