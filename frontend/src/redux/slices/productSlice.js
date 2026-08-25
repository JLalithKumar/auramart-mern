import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../services/api';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ keyword = '', category = '', minPrice = '', maxPrice = '', sort = '', page = 1 }, { rejectWithValue }) => {
    try {
      let queryParams = new URLSearchParams();
      if (keyword) queryParams.append('keyword', keyword);
      if (category) queryParams.append('category', category);
      if (minPrice) queryParams.append('minPrice', minPrice);
      if (maxPrice) queryParams.append('maxPrice', maxPrice);
      if (sort) queryParams.append('sort', sort);
      if (page) queryParams.append('page', page);

      const { data } = await API.get(`/products?${queryParams.toString()}`);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await API.get(`/products/${id}`);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

export const createReviewAsync = createAsyncThunk(
  'products/createReview',
  async ({ productId, rating, comment }, { rejectWithValue }) => {
    try {
      const { data } = await API.post(`/products/${productId}/reviews`, { rating, comment });
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    product: null,
    page: 1,
    pages: 1,
    total: 0,
    loading: false,
    error: null,
    reviewSuccess: false
  },
  reducers: {
    resetProductDetails: (state) => {
      state.product = null;
      state.error = null;
      state.reviewSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Product By ID
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Review
      .addCase(createReviewAsync.fulfilled, (state) => {
        state.reviewSuccess = true;
      });
  }
});

export const { resetProductDetails } = productSlice.actions;
export default productSlice.reducer;
