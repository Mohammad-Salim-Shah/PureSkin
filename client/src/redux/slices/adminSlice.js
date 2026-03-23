import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import adminService from '../services/adminService';

const initialState = {
  stats: null,
  users: [],
  products: [],
  orders: [],
  adminProducts: [],
  adminOrders: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  },
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Get dashboard stats
export const getDashboardStats = createAsyncThunk(
  'admin/getDashboardStats',
  async (_, thunkAPI) => {
    try {
      const response = await adminService.getDashboardStats();
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all users
export const getUsers = createAsyncThunk(
  'admin/getUsers',
  async (params, thunkAPI) => {
    try {
      const response = await adminService.getUsers(params);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete user
export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId, thunkAPI) => {
    try {
      const response = await adminService.deleteUser(userId);
      return { userId, ...response.data };
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all products (admin)
export const getAdminProducts = createAsyncThunk(
  'admin/getAdminProducts',
  async (params, thunkAPI) => {
    try {
      const response = await adminService.getProducts(params);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create product
export const createProduct = createAsyncThunk(
  'admin/createProduct',
  async (productData, thunkAPI) => {
    try {
      const response = await adminService.createProduct(productData);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update product
export const updateProduct = createAsyncThunk(
  'admin/updateProduct',
  async ({ productId, productData }, thunkAPI) => {
    try {
      const response = await adminService.updateProduct(productId, productData);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete product
export const deleteProduct = createAsyncThunk(
  'admin/deleteProduct',
  async (productId, thunkAPI) => {
    try {
      const response = await adminService.deleteProduct(productId);
      return { productId, ...response.data };
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all orders (admin)
export const getAdminOrders = createAsyncThunk(
  'admin/getAdminOrders',
  async (params, thunkAPI) => {
    try {
      const response = await adminService.getOrders(params);
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update order status
export const updateOrderStatus = createAsyncThunk(
  'admin/updateOrderStatus',
  async ({ orderId, status }, thunkAPI) => {
    try {
      const response = await adminService.updateOrderStatus(orderId, { status });
      return response.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Dashboard Stats
      .addCase(getDashboardStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.stats = action.payload.stats;
        state.recentOrders = action.payload.recentOrders;
        state.lowStockProducts = action.payload.lowStockProducts;
      })
      .addCase(getDashboardStats.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Users
      .addCase(getUsers.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.pagination = action.payload.pagination;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(user => user._id !== action.payload.userId);
        state.isSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.isError = true;
        state.message = action.payload;
      })
      // Products
      .addCase(getAdminProducts.fulfilled, (state, action) => {
        state.adminProducts = action.payload.products;
        state.pagination = action.payload.pagination;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.adminProducts.unshift(action.payload.product);
        state.isSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.adminProducts.findIndex(product => product._id === action.payload.product._id);
        if (index !== -1) {
          state.adminProducts[index] = action.payload.product;
        }
        state.isSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.adminProducts = state.adminProducts.filter(product => product._id !== action.payload.productId);
        state.isSuccess = true;
        state.message = action.payload.message;
      })
      // Orders
      .addCase(getAdminOrders.fulfilled, (state, action) => {
        state.adminOrders = action.payload.orders;
        state.pagination = action.payload.pagination;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.adminOrders.findIndex(order => order._id === action.payload.order._id);
        if (index !== -1) {
          state.adminOrders[index] = action.payload.order;
        }
        state.isSuccess = true;
        state.message = action.payload.message;
      });
  },
});

export const { reset } = adminSlice.actions;
export default adminSlice.reducer;
