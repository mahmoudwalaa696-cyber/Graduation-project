import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user : null,

};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    //  Login
    setUser: (state, action) => {
 state.user  = action.payload;
  
    },

    //  Logout
    logout: (state) => {
      state.user  = null;
 
    },
  },
});

export const { setUser,logout } = AuthSlice.actions;

export default AuthSlice.reducer;