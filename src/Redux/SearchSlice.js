import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    query: "",
    category:"all",
}
export const SearchSlice =createSlice({
 name:"search",
  initialState,
  reducers: {
 setSearchQuery:(state,actions)=>{
    state.query = actions.payload
 }
  },
});

export const { setSearchQuery } = SearchSlice.actions;

export default SearchSlice.reducer;