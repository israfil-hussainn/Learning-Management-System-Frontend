import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../../Helpers/axiosInstance";

// -------------------- Initial State --------------------

const safeJsonParse = (value, fallback) => {
  try {
    if (value === null || value === undefined) return fallback;
    if (value === "undefined" || value === "null" || value === "") return fallback;
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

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

const initialState = {
  isLoggedIn: safeJsonParse(localStorage.getItem("isLoggedIn"), false) || false,
  role: localStorage.getItem("role") || "",
  data: safeJsonParse(localStorage.getItem("data"), {}),
};

// -------------------- Signup --------------------

export const createAccount = createAsyncThunk(
  "/auth/signup",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("user/signup", data);

      // If backend requires email verification, don't persist auth token yet
      if (!res.data?.verificationRequired) {
        const authToken =
          res.data?.token ??
          res.data?.user?.token ??
          res.data?.accessToken ??
          res.data?.jwt;
        if (authToken) {
          localStorage.setItem("token", authToken);
        }
      }

      return {
        newUser: res.data.user,
        message: res.data.message,
        success: res.data.success,
        verificationRequired: !!res.data?.verificationRequired,
      };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create account");
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Login --------------------

export const login = createAsyncThunk(
  "/auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("user/login", data);
      toast.success(res.data.message);

      const checkLogin = res.data.user;

      // Login successful to localStorage me user data save
      localStorage.setItem("isLoggedIn", true);
      localStorage.setItem("role", checkLogin.role);
      safeSetJson("data", checkLogin);
      // Store token so axios interceptor can send it with every API call
      const authToken =
        res.data?.token ??
        checkLogin?.token ??
        res.data?.accessToken ??
        res.data?.jwt;
      if (authToken) localStorage.setItem("token", authToken);

      return {
        checkLogin,
        message: res.data.message,
        success: res.data.success,
      };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
      return rejectWithValue(error.response.data);
    }
  }
);

// ---------------Login With Google and Signup--------------------

export const googleLogin = createAsyncThunk(
  "auth/googleLogin",
  async ({ token, userInfo }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("user/google", {  
        token,
        userInfo,
      });
      // Store token so axios interceptor can send it with every API call (fixes 401)
      // Backend must return one of these in the login response; otherwise 401 will continue
      const authToken =
        res.data?.token ||
        res.data?.user?.token ||
        res.data?.accessToken ||
        res.data?.jwt ||
        res.data?.data?.token;
      if (authToken) localStorage.setItem("token", authToken);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Google login failed" });
    }
  }
);


// -------------------- Logout --------------------

export const logout = createAsyncThunk(
  "/auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("user/logout");
      toast.success(res.data.message);
      localStorage.clear();
      return { success: res.data?.success ?? true, message: res.data.message };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed");
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Get User Data --------------------

export const GetUserData = createAsyncThunk(
  "/user/details",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/user/details");
      return res.data.data; // backend se user ka pura profile data
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Update User Profile --------------------

export const UpdateUser = createAsyncThunk(
  "/user/profile",
  async (userData, { rejectWithValue }) => {
    try {
      const response = axiosInstance.put("/user/profile", userData);

      toast.promise(response, {
        loading: "Updating your Profile",
        success: "Profile Updated Successfully!",
        error: "Updation Failed",
      });

      const res = await response;
      return res.data; // backend se updated user data
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Change Email --------------------

export const UpdateEmail = createAsyncThunk(
  "/user/change-email",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/user/change-email", payload);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message);
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Forgot Password --------------------

export const ForgotPassword = createAsyncThunk(
  "/user/reset",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/user/reset", payload);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message);
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Reset Password --------------------

export const resetPassword = createAsyncThunk(
  "/user/reset",
  async ({ token, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/user/reset/${token}`, {
        password,
      });
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Change Password --------------------

export const UpdatePassword = createAsyncThunk(
  "/user/change-password",
  async (password, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/user/change-password",
        password
      );
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message);
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Delete Account --------------------

export const DeleteAccount = createAsyncThunk(
  "/user/deleteUser",
  async ({ password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete("/user/deleteUser", {
        data: { password },
      });
      localStorage.clear();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message);
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Verify Email --------------------

export const verifyEmail = createAsyncThunk(
  "/auth/verify-email",
  async (token, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/user/verify-email/${token}`);

      const authToken =
        res.data?.token ??
        res.data?.user?.token ??
        res.data?.accessToken ??
        res.data?.jwt;

      if (authToken) {
        localStorage.setItem("token", authToken);
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", res.data?.user?.role || "Student");
        safeSetJson("data", res.data?.user || {});
      }

      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Email verification failed";
      return rejectWithValue({ message });
    }
  }
);

// -------------------- Official Signup --------------------

export const OfficialSignup = createAsyncThunk(
  "user/createAccountOfficial",
  async (official, { rejectWithValue }) => {
    try {
      await axiosInstance.post("/user/create-account-official", official);

      // Show success toast
      toast.success("Official Account Created Successfully");

      // Return data if needed
      return { message: "Official Account Created Successfully" };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(message);
      return rejectWithValue(error?.response?.data || { message });
    }
  }
);

// -------------------- Auth Slice --------------------
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Signup: email verification may be required
      .addCase(createAccount.fulfilled, (state, action) => {
        if (action.payload.success && !action.payload.verificationRequired) {
          state.isLoggedIn = true;
          state.role = action.payload.newUser.role;
          state.data = action.payload.newUser;
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("role", action.payload.newUser.role);
          safeSetJson("data", action.payload.newUser);
        }
      })
      // Verify email success case
      .addCase(verifyEmail.fulfilled, (state, action) => {
        if (action.payload?.success) {
          const user = action.payload.user;
          state.isLoggedIn = true;
          state.role = user?.role || "Student";
          state.data = user || {};
        }
      })
      // Login success case
      .addCase(login.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.isLoggedIn = true;
          state.role = action.payload.checkLogin.role;
          state.data = action.payload.checkLogin;
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("role", action.payload.checkLogin.role);
          safeSetJson("data", action.payload.checkLogin);
        }
      })
      // Login and Signup with Google success case
      .addCase(googleLogin.fulfilled, (state, action) => {
        if (action.payload.success) {
          const user = action.payload.user;
          state.isLoggedIn = true;
          state.role = user.role || "Student";
          state.data = user;
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("role", user.role || "Student");
          safeSetJson("data", user);
          // So axios sends Bearer token on every API call (fixes 401 after Google login)
          if (user?.token) localStorage.setItem("token", user.token);
        }
      })
      // Logout success case
      .addCase(logout.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.role = "";
        state.data = {};
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("role");
        localStorage.removeItem("data");
        localStorage.removeItem("token");
      })
      // User data fetch
      .addCase(GetUserData.fulfilled, (state, action) => {
        const userData = action.payload;
        state.data = userData;
        safeSetJson("data", userData);
      })
      // Profile update
      .addCase(UpdateUser.fulfilled, (state, action) => {
        const updatedUser = action.payload.data;
        state.data = updatedUser;
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", updatedUser.role);
        safeSetJson("data", updatedUser);
      })
      // Email update
      .addCase(UpdateEmail.fulfilled, (state, action) => {
        const updatedEmail = action.payload.data;
        state.data = updatedEmail;
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", updatedEmail.role);
        safeSetJson("data", updatedEmail);
        toast.success("Email Changed Successfully");
      })
      // Password update
      .addCase(UpdatePassword.fulfilled, (state, action) => {
        const updatedPassword = action.payload.data;
        state.data = updatedPassword;
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("role", updatedPassword.role);
        safeSetJson("data", updatedPassword);
        toast.success("Password Changed Successfully");
      })
      // Account delete
      .addCase(DeleteAccount.fulfilled, (state, action) => {
        state.data = {};
        state.isLoggedIn = false;
        state.role = "";
        toast.success("Account Deleted Permanently");
      })
      // Forgot password
      .addCase(ForgotPassword.fulfilled, (state, action) => {
        const forgotLink = action.payload.data; // backend se reset link
        state.data = forgotLink;
      });
  },
});

export default authSlice.reducer;
