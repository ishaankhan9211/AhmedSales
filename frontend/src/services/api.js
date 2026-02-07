import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Products API
export const productsApi = {
  getAll: () => apiClient.get('/products'),
  getWholesale: () => apiClient.get('/products/wholesale'),
  getRetail: () => apiClient.get('/products/retail'),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
};

// Inquiries API
export const inquiriesApi = {
  create: (data) => apiClient.post('/inquiries', data),
  getAll: () => apiClient.get('/inquiries'),
  getById: (id) => apiClient.get(`/inquiries/${id}`),
  updateStatus: (id, status) => apiClient.put(`/inquiries/${id}/status`, { status }),
};

// Admin API
export const adminApi = {
  login: (email, password) => apiClient.post('/admin/login', { email, password }),
  logout: () => {
    localStorage.removeItem('adminToken');
    return Promise.resolve();
  },
  isAuthenticated: () => {
    const token = localStorage.getItem('adminToken');
    return !!token;
  },
};

export default apiClient;
