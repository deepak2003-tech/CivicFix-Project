
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
});

// Attach the login token to protected API requests
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('civicfix_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors consistently
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        'API Error:',
        error.response.data.message || 'Request failed'
      );
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timed out.');
    } else {
      console.error('Unable to connect to CivicFix server.');
    }

    return Promise.reject(error);
  }
);

export default api;
