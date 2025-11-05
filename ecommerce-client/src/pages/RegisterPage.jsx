import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

// Using the same styles as LoginPage for consistency
const registerContainerStyles = {
  maxWidth: '400px',
  margin: '2rem auto',
  padding: '2rem',
  border: '1px solid #ccc',
  borderRadius: '8px',
};

const formGroupStyles = {
  marginBottom: '1rem',
};

const labelStyles = {
  display: 'block',
  marginBottom: '0.5rem',
};

const inputStyles = {
  width: '100%',
  padding: '0.5rem',
  fontSize: '1rem',
  boxSizing: 'border-box',
};

const buttonStyles = {
  width: '100%',
  padding: '0.75rem',
  fontSize: '1rem',
  backgroundColor: '#28a745', // Green color for register
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const errorStyles = {
  color: 'red',
  marginBottom: '1rem',
};

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await register(email, password);
      // On success, navigate to the homepage
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={registerContainerStyles}>
      <h2>Register</h2>
      {error && <p style={errorStyles}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={formGroupStyles}>
          <label htmlFor="email" style={labelStyles}>Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyles}
          />
        </div>
        <div style={formGroupStyles}>
          <label htmlFor="password" style={labelStyles}>Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyles}
          />
        </div>
        <div style={formGroupStyles}>
          <label htmlFor="confirmPassword" style={labelStyles}>Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={inputStyles}
          />
        </div>
        <button type="submit" style={buttonStyles}>Register</button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterPage;