import axiosInstance from "../../Helpers/axiosInstance";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


 //  createOrder - STEP 1 of payment flow

export const createOrder = createAsyncThunk(
  "payment/createOrder",
  async ({ courseId }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/payment/create-order", { courseId });
      return res.data; // order details from backend
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

//   verifyPayment - STEP 2 of payment flow

export const verifyPayment = createAsyncThunk(
  "payment/verifyPayment",
  async ({ paymentId, orderId, signature }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/payment/verify-payment", {
        paymentId,
        orderId,
        signature,
      });
      return res.data; // verification status
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);


 //  Payment Slice - Redux state for handling payments

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    order: null,     
    loading: false, 
    success: false,  
    error: null,    
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---------- CREATE ORDER ----------
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload; // store backend order data
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      })

      // ---------- VERIFY PAYMENT ----------
      .addCase(verifyPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyPayment.fulfilled, (state) => {
        state.loading = false;
        state.success = true; // payment verified successfully
      })
      .addCase(verifyPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      });
  },
});

export default paymentSlice.reducer;
