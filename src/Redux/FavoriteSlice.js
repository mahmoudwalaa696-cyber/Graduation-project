import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Favorites: [],
};

export const FavoriteSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    Favorites: (state, action) => {
      const exist = state.Favorites.find(
        (item) => item.id === action.payload.id,
      );

      if (exist) {
        // ❌ لو موجود → احذفه
        state.Favorites = state.Favorites.filter(
          (item) => item.id !== action.payload.id,
        );
      } else {
        // ✅ لو مش موجود → ضيفه
        state.Favorites.push(action.payload);
      }
    }, 
    clearAllItemsFavorites: (state) => {
      state.Favorites = [];
    },
  },
});

export const { Favorites,clearAllItemsFavorites } = FavoriteSlice.actions;

export default FavoriteSlice.reducer;
