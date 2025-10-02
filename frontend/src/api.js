import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Vite proxies this to http://localhost:8080
  withCredentials: true, // Essential for session-based Spring Security
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;