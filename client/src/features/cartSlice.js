import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
//──────────────Fetch cart from DB on login / page load ──────────────
export const getAllCart = createAsyncThunk(
  `cart/getAll`,
  async ({ userId }) => {
    try {
      const res = await axios.post(
        `http://localhost:3001/api/cart/getAll:${userId}`,
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }
); 
//─────────────── Add item to cart (POST) ──────────────────────────────
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, product }) => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/cart/addToCart",
        {
          userId:userId,
          productId:product.product_id,
          name:product.name,
          price:product.price
        }
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }
);
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items:     [],    // cart items from DB
    isLoading: false,
    error:     null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(addToCart.pending,(state,action)=>{
      state.isLoading = true
      state.error = null
    })
    .addCase(addToCart.fulfilled,(state,action)=>{
      state.items.push(action.payload)
      state.error = null
      state.isLoading = false
    })
    .addCase(addToCart.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.error.message;
    })
    .addCase(getAllCart.pending,(state,action)=>{
      state.isLoading = true
      state.error = null
    })
    .addCase(getAllCart.fulfilled,(state,action)=>{
      state.items = action.payload.items
      state.error = null
      state.isLoading = false
    }) 
    .addCase(getAllCart.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.error.message;
    }) 
  }
})


export default cartSlice.reducer

