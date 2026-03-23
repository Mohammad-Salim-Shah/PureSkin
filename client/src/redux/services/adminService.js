import axios from 'axios';

const API_URL = '/api/admin/';

// Set auth token in headers
const authConfig = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Get dashboard stats
const getDashboardStats = async () => {
  const response = await axios.get(API_URL + 'dashboard', authConfig());
  return response;
};

// Get all users
const getUsers = async (params) => {
  const response = await axios.get(API_URL + 'users', { ...authConfig(), params });
  return response;
};

// Delete user
const deleteUser = async (userId) => {
  const response = await axios.delete(API_URL + `users/${userId}`, authConfig());
  return response;
};

// Get all products (admin)
const getProducts = async (params) => {
  const response = await axios.get(API_URL + 'products', { ...authConfig(), params });
  return response;
};

// Create product
const createProduct = async (productData) => {
  const response = await axios.post(API_URL + 'products', productData, authConfig());
  return response;
};

// Update product
const updateProduct = async (productId, productData) => {
  const response = await axios.put(API_URL + `products/${productId}`, productData, authConfig());
  return response;
};

// Delete product
const deleteProduct = async (productId) => {
  const response = await axios.delete(API_URL + `products/${productId}`, authConfig());
  return response;
};

// Get all orders (admin)
const getOrders = async (params) => {
  const response = await axios.get(API_URL + 'orders', { ...authConfig(), params });
  return response;
};

// Update order status
const updateOrderStatus = async (orderId, statusData) => {
  const response = await axios.put(API_URL + `orders/${orderId}/status`, statusData, authConfig());
  return response;
};

const adminService = {
  getDashboardStats,
  getUsers,
  deleteUser,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  updateOrderStatus,
};

export default adminService;
