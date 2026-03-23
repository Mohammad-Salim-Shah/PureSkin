import axios from 'axios';

const API_URL = '/api/orders/';

// Set auth token in headers
const authConfig = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Create new order
const createOrder = async (orderData) => {
  const response = await axios.post(API_URL, orderData, authConfig());
  return response;
};

// Get user orders
const getOrders = async (params) => {
  const response = await axios.get(API_URL, { ...authConfig(), params });
  return response;
};

// Get single order
const getOrder = async (orderId) => {
  const response = await axios.get(API_URL + orderId, authConfig());
  return response;
};

// Cancel order
const cancelOrder = async (orderId) => {
  const response = await axios.put(API_URL + `${orderId}/cancel`, {}, authConfig());
  return response;
};

const orderService = {
  createOrder,
  getOrders,
  getOrder,
  cancelOrder,
};

export default orderService;
