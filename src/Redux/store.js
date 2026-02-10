import { configureStore } from "@reduxjs/toolkit";
import authSliceReducer from "./Slices/AuthSlice"
import courseSliceReducer from "./Slices/CourseSlice"
import paymentSliceReducer from "./Slices/RazorpaySlice"
import doubtReducer from "./Slices/DoubtSlice"
import reviewReducer from "./Slices/ReviewSlice"
import adminReducer from "./Slices/AdminSlice"
const store = configureStore({
    reducer: {
        auth: authSliceReducer,
        course: courseSliceReducer,
        payment: paymentSliceReducer,
        doubt: doubtReducer,
        review:  reviewReducer,
        users: adminReducer
    },
    devTools: true
})

export default store;