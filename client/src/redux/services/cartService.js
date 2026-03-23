import axios from 'axios';

const API_URL = '/api/cart/';

// Set auth token in headers
const authConfig = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Get cart items
const getCart = async () => {
  const response = await axios.get(API_URL, authConfig());
  return response;
};

// Add item to cart
const addToCart = async (itemData) => {
  const response = await axios.post(API_URL + 'add', itemData, authConfig());
  return response;
};

// Update cart item
const updateCart = async (itemData) => {
  const response = await axios.put(API_URL + 'update', itemData, authConfig());
  return response;
};

// Remove item from cart
const removeFromCart = async (productId) => {
  const response = await axios.delete(API_URL + `remove/${productId}`, authConfig());
  return response;
};

// Clear cart
const clearCart = async () => {
  const response = await axios.delete(API_URL + 'clear', authConfig());
  return response;
};

const cartService = {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  clearCart,
};

export default cartService;
