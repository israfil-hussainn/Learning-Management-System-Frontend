import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../../Helpers/axiosInstance";

const initialState = {
  reviewData: [],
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

// -------------------- Add Reviews ----------------
export const AddReview = createAsyncThunk(
  "/courses/Addreview",
  async ({ data, courseId }, { rejectWithValue }) => {
    try {
      const promise = axiosInstance.post(`review/${courseId}/add-review`, data);
      toast.promise(promise, {
        loading: "Adding Review",
        success: "Review Added Successfully 🚀",
        error: "Review Adding Failed",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ------------------Get All Reviews --------------

export const GetReview = createAsyncThunk(
  "/courses/Getreview",
  async (courseId, { rejectWithValue }) => {
    try {
      const promise = axiosInstance.get(`review/${courseId}/get-all-review`);
      toast.promise(promise, {
        loading: "Fetching Review",
        success: "Review Fetching Successfully 🚀",
        error: "Review Fetching Failed",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ------------------Delete Reviews --------------

export const DeleteReview = createAsyncThunk(
  "/courses/Deletereview",
  async ({ courseId, reviewId }, { rejectWithValue }) => {
    try {
      const promise = axiosInstance.delete(
        `review/${courseId}/${reviewId}/delete-review`
      );
      toast.promise(promise, {
        loading: "Deleting Review",
        success: "Review Deleted Successfully 🚀",
        error: "Review Deleting Failed",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ------------------ Course Slice -----------------
const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //----- Add Reviews Slice ----
      .addCase(AddReview.fulfilled, (state, action) => {
        const newReview = action.payload;
        if (Array.isArray(state.reviewData)) {
          state.reviewData.unshift(newReview);
        } else {
          state.reviewData = [newReview];
        }
      })

      //----- Get Reviews Slice ----
      .addCase(GetReview.fulfilled, (state, action) => {
        if (action?.payload) {
          state.reviewData = [...action.payload];
        }
      })

      //----- Delete Reviews Slice ----
      .addCase(DeleteReview.fulfilled, (state, action) => {
        const deletedId = action.meta.arg.reviewId;
        if (Array.isArray(state.reviewData)) {
          state.reviewData = state.reviewData.filter(
            (review) => review._id !== deletedId
          );
        }
      });
  },
});

export default reviewSlice.reducer;
