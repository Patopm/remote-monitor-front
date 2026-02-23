import axios from 'axios';

// Since we use Caddy as a reverse proxy on https://localhost, 
// we can use a relative URL. Caddy will forward /api to Go.
export const api = axios.create({
  baseURL: 'https://localhost/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to automatically attach the JWT token if it exists
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
