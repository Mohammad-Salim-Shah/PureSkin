import axios from 'axios';

const API_URL = '/api/products/';

// Get all products
const getProducts = async (params) => {
  const response = await axios.get(API_URL, { params });
  return response;
};

// Get single product
const getProduct = async (productId) => {
  const response = await axios.get(API_URL + productId);
  return response;
};

// Get categories
const getCategories = async () => {
  const response = await axios.get(API_URL + 'categories/all');
  return response;
};

// Add product review
const addReview = async (productId, reviewData, config) => {
  const response = await axios.post(API_URL + `${productId}/reviews`, reviewData, config);
  return response;
};

const productService = {
  getProducts,
  getProduct,
  getCategories,
  addReview,
};

export default productService;
