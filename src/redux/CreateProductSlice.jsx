import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getProduct = createAsyncThunk(
  "PRODUCT_SLICE/getProduct",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "https://api-crud.elcho.dev/api/v1/4a989-f82fb-ca2ad/dom"
      );
      console.log(res, "redeeeee");

      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  product: [],
  favorite: JSON.parse(localStorage.getItem("favorite")) || [],
  loading: false,
  error: null,
};

const createProductSlice = createSlice({
  name: "PRODUCT_SLICE",
  initialState,
  reducers: {
    addFavorite(state, action) {
      state.favorite = action.payload;
      localStorage.setItem("favorite", JSON.stringify(state.favorite));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(getProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Произошла ошибка";
      });
  },
});

export const { addFavorite } = createProductSlice.actions; 
export default createProductSlice.reducer;
