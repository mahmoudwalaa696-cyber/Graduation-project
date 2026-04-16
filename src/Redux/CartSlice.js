import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  Products: [],
  cartCategory: [],
  selectedCategory: "all",
};

export const CartSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.Products.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity += action.payload.quantity;
      } else {
        state.Products.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
    increment: (state, action) => {
      const item = state.Products.find((item) => item.id === action.payload);
      item.quantity++;
    },
    decrement: (state, action) => {
      const item = state.Products.find((item) => item.id === action.payload);
      if (item.quantity === 1) {
        item.quantity = 1;
      } else {
        item.quantity--;
      }
    },
    deleteItem: (state, action) => {
      state.Products = state.Products.filter(
        (item) => item.id !== action.payload,
      );
    },
    clearAllItems: (state) => {
      state.Products = [];
    },
    cartCategory: (state, action) => {
      state.cartCategory.push(action.payload);
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const {
  addToCart,
  increment,
  decrement,
  deleteItem,
  clearAllItems,
  cartCategory,
  setCategory,
} = CartSlice.actions;

export default CartSlice.reducer;
