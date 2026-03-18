import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";

const initialState = {
  userData: [],
  searchedUser: null, // for user search results
  data: (() => {
    try {
      const raw = localStorage.getItem("data");
      if (!raw || raw === "undefined" || raw === "null") return {};
      return JSON.parse(raw);
    } catch {
      return {};
    }
  })(),
};

// ------------------Get Count of All--------------
export const GetUserCount = createAsyncThunk(
  "/users/GetuserCount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("user/getuser");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ------------------Get User Info --------------
export const GetUserDetails = createAsyncThunk(
  "user/getUserDetails",
  async (email, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/user/getUserByEmail?email=${email}`);
      return response.data; // fixed
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error fetching user details" });
    }
  }
);

// ------------------ Slice -----------------
const adminSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetUserCount.fulfilled, (state, action) => {
        if (action.payload) {
          state.userData = action.payload;
        }
      })
      .addCase(GetUserDetails.fulfilled, (state, action) => {
        state.searchedUser = action.payload;
      })
  },
});

export default adminSlice.reducer;
