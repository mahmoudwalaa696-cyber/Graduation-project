import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import cartReducer from "./CartSlice";
import FavoritesReducer from "./FavoriteSlice";
import searchReducer from "./SearchSlice"
import ThemeReducer from "./ThemeSlice"
import { persistReducer, persistStore } from "redux-persist";

const storage = {
  getItem: (key) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) => {
    localStorage.setItem(key, value);
    return Promise.resolve(true);
  },
  removeItem: (key) => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const cartPersistConfig = {
  key: "cart",
  storage,
};

const FavoritesPersistConfig = {
  key: "Favorites",
  storage,
};

const authPersistConfig = {
  key: "auth",
  storage,
};


const ThemePersistConfig = {
  key: "theme",
  storage,
};
const persistedAuth = persistReducer(authPersistConfig, authReducer);

const persistedCart = persistReducer(cartPersistConfig, cartReducer);
const persistedFavorites = persistReducer(FavoritesPersistConfig, FavoritesReducer);
const persistedTheme = persistReducer(ThemePersistConfig, ThemeReducer);
export const store = configureStore({
  reducer: {
   cart: persistedCart,
  favorite: persistedFavorites,
  auth: persistedAuth,
  search: searchReducer,
  theme: persistedTheme,
  },

  // 🔥 أهم سطر لحل التحذير
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);