import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../../Helpers/axiosInstance";

const safeSetJson = (key, value) => {
  try {
    const json = JSON.stringify(value);
    if (json === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, json);
    }
  } catch {
    // ignore storage errors
  }
};

// Create new doubt
export const createDoubt = createAsyncThunk(
  "doubts/createDoubt",
  async (message, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/doubt", { message });
      return response.data.doubt;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Update doubt
export const updateDoubt = createAsyncThunk(
  "doubts/updateDoubt",
  async ({ doubtId, message }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/doubt/${doubtId}`, { message });
      return response.data.doubt;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Delete doubt
export const deleteDoubt = createAsyncThunk(
  "doubts/deleteDoubt",
  async ({ doubtId }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/doubt/${doubtId}`);
      return { doubtId };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Show All Doubt
export const ShowDoubt = createAsyncThunk(
  "doubts/ShowDoubt",
  async (message, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/doubt", { message });
      return response.data.doubt;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

//Query Taking
export const ContactUs = createAsyncThunk(
  "doubt/contactus",
  async (contactData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/doubt/contact-us", contactData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const doubtSlice = createSlice({
  name: "doubt",
  initialState: {
    doubt: [],
    loading: false,
    error: null,
    data: (() => {
      try {
        const raw = localStorage.getItem("data");
        if (!raw || raw === "undefined" || raw === "null") return {};
        return JSON.parse(raw);
      } catch {
        return {};
      }
    })(),
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // For Add Doubt
      .addCase(createDoubt.fulfilled, (state, action) => {
        const AddDoubt = action.payload;
        safeSetJson("data", AddDoubt);
      })
      // For Update Doubt
      .addCase(updateDoubt.fulfilled, (state, action) => {
        const updatedDoubt = action.payload;
        // State ke doubts array me ussi _id wala doubt replace karo
        state.doubt = state.doubt.map((d) =>
          d._id === updatedDoubt._id ? updatedDoubt : d
        );
      })
      // For Delete Doubt
      .addCase(deleteDoubt.fulfilled, (state, action) => {
        const { doubtId } = action.payload;
        state.doubt = state.doubt.filter((d) => d._id !== doubtId);
      })

      // For Show Doubts
      .addCase(ShowDoubt.fulfilled, (state, action) => {
        const allDoubt = action.payload;
        state.doubt = allDoubt;
        safeSetJson("data", allDoubt);
      })
      //For Query
      .addCase(ContactUs.fulfilled, (state, action) => {
        state.newContact = action.payload;
        safeSetJson("data", action.payload);
      });
  },
});
export default doubtSlice.reducer;
