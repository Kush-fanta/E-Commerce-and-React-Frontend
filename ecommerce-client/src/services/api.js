import axios from 'axios';

const API_URL = '/api'; 

const api = axios.create({
  baseURL: API_URL,
});

// The request interceptor (for adding the token) stays exactly the same.
api.interceptors.request.use(
  (config) => {
    // Get the token from localStorage
    const user = JSON.parse(localStorage.getItem('user'));

    if (user && user.token) {
      // Add it to the 'Authorization' header
      config.headers['Authorization'] = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;