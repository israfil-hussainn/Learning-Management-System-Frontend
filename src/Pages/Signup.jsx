import { FaEye, FaEyeSlash } from "react-icons/fa";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createAccount as createAccountThunk, googleLogin } from "../Redux/Slices/AuthSlice";
import { GoogleLogin } from "@react-oauth/google";
import { useTheme } from "../Context/ThemeContext";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme } = useTheme();

  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    role:""
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value,
    });
  }

  async function createAccount(event) {
    event.preventDefault();

    if (!signupData.name || !signupData.email || !signupData.password) {
      toast.error("Please fill all the details");
      return;
    }

    if (signupData.name.length < 3) {
      toast.error("Name must be atleast 3 characters");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!signupData.email.match(emailRegex)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (signupData.password.length < 8) {
      toast.error("Password must be atleast 8 characters");
      return;
    }

    const response = await dispatch(createAccountThunk(signupData));

    if (response?.payload?.success) {
      toast.success(response.payload.message);

      if (response.payload.verificationRequired) {
        // Email verification required before login
        navigate("/login");
        return;
      }

      navigate("/home");

      setSignupData({
        name: "",
        email: "",
        password: "",
      });
    }
  }

  const onGoogleSuccess = async (credentialResponse) => {
    try {
      const idToken = credentialResponse.credential;
      const res = await dispatch(googleLogin({ token: idToken }));
      if (res?.payload?.success) {
        toast.success("Login successful!");
        navigate("/home");
      } else {
        toast.error(res?.payload?.message || "Login failed");
      }
    } catch (err) {
      toast.error("Google Login Failed");
    }
  };

  const onGoogleError = () => toast.error("Google Login Cancelled");

  return (
    <div className="min-h-screen flex items-center justify-center dark:from-slate-950 dark:via-slate-950 dark:to-black px-4 py-10">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-white/5 backdrop-blur-xl shadow-2xl grid md:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="relative hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-700 dark:via-teal-700 dark:to-cyan-700 text-white">
          <div>
            <p className="text-sm font-semibold tracking-widest text-white/90">ZeroByte LMS</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight">
              Start learning.
              <span className="block text-white/90">Create your account.</span>
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Join in seconds and access subjects, lectures, and resources in one
              place.
            </p>

            <div className="mt-7 space-y-3 text-sm text-white/85">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-white/80" />
                <span>Personalized learning experience</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-white/80" />
                <span>Track progress across courses</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-white/80" />
                <span>Clean UI in dark and light mode</span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-widest text-white/80 uppercase">
                  Continue with
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Google</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-white/15 px-2 py-1 text-[11px] font-semibold text-white/85">
                One-tap
              </span>
            </div>

            <div className="mt-3">
              <GoogleLogin
                onSuccess={onGoogleSuccess}
                onError={onGoogleError}
                theme={resolvedTheme === "dark" ? "filled_black" : "outline"}
                size="large"
                shape="pill"
                text="continue_with"
              />
            </div>
          </div>

          {/* Decorative glow */}
          <div
            aria-hidden
            className="absolute -right-24 -bottom-24 w-72 h-72 rounded-full opacity-35 bg-gradient-to-tr from-amber-300 to-white blur-3xl mix-blend-screen"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="p-6 sm:p-10 bg-black/10 dark:bg-slate-950/60">
          <form onSubmit={createAccount} className="max-w-md mx-auto">
            <div className="md:hidden mb-6">
              <p className="text-xs font-semibold tracking-widest text-slate-600 dark:text-slate-300">ZeroByte LMS</p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                Create your account
              </h2>
            </div>

            <h3 className="text-slate-900 dark:text-slate-100 text-2xl font-bold">
              Sign up
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Fill in the details to get started.
            </p>

            <div className="mt-6">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Full Name
              </label>
              <input
                name="name"
                id="name"
                type="text"
                className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 focus:outline-none focus:ring-4 focus:ring-emerald-200/60 dark:focus:ring-emerald-500/20 transition text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                placeholder="Enter your name"
                autoComplete="off"
                onChange={handleUserInput}
                value={signupData.name}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="off"
                className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 focus:outline-none focus:ring-4 focus:ring-emerald-200/60 dark:focus:ring-emerald-500/20 transition text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                placeholder="you@example.com"
                onChange={handleUserInput}
                value={signupData.email}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 focus:outline-none focus:ring-4 focus:ring-emerald-200/60 dark:focus:ring-emerald-500/20 transition text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 pr-11"
                  placeholder="Create a password"
                  onChange={handleUserInput}
                  value={signupData.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 w-full inline-flex items-center justify-center rounded-xl px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-600/15 hover:from-emerald-500 hover:to-teal-500 active:scale-[0.99] transition"
            >
              Create account
            </button>

            <div className="mt-6 md:hidden">
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden>
                  <div className="w-full border-t border-slate-200/80 dark:border-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-wider">
                  <span className="px-2 bg-white/85 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <div className="transform scale-[1.02]">
                  <GoogleLogin
                    onSuccess={onGoogleSuccess}
                    onError={onGoogleError}
                    theme={resolvedTheme === "dark" ? "filled_black" : "outline"}
                    size="large"
                    shape="pill"
                    text="continue_with"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                className="font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
                to="/login"
              >
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
