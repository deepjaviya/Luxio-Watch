import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  menWatches: [],
  womenWatches: [],
  allMenWatches: [],
  allWomenWatches: [],
  searchText: ""
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action) {
      state.allMenWatches = action.payload.menWatches || [];
      state.allWomenWatches = action.payload.womenWatches || [];
      state.menWatches = action.payload.menWatches || [];
      state.womenWatches = action.payload.womenWatches || [];
    },

    setSearchText(state, action) {
      state.searchText = action.payload;

      const text = action.payload.toLowerCase();

      state.menWatches = state.allMenWatches.filter(item =>
        item.name.toLowerCase().includes(text)
      );

      state.womenWatches = state.allWomenWatches.filter(item =>
        item.name.toLowerCase().includes(text)
      );
    }
  }
});

export const { setProducts, setSearchText } = productSlice.actions;
export default productSlice.reducer;

