import { FaEye, FaEyeSlash } from "react-icons/fa";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createAccount as createAccountThunk, googleLogin } from "../Redux/Slices/AuthSlice";
import { GoogleLogin } from "@react-oauth/google";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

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
      navigate("/home");

      setSignupData({
        name: "",
        email: "",
        password: "",
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-slate-900 to-black px-6">
      <div className="max-w-5xl w-full bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="relative p-10 flex flex-col justify-center bg-gradient-to-b from-emerald-700 to-emerald-900 text-white">
          <h2 className="text-3xl font-bold">Join ZeroByte Web Today</h2>
          <p className="mt-4 text-emerald-100/90 leading-relaxed">
            Create your account in just a few clicks and unlock exclusive
            features, powerful tools, and a smooth experience crafted for
            professionals.
          </p>

          {/* Social signup buttons */}
          <div className="mt-8 flex justify-center">
            <div className="transform scale-110">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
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
                }}
                onError={() => toast.error("Google Login Cancelled")}
                theme="ghost"
                size="large"
                shape="pill"
                text="continue_with"
                fullWidth="boolean"
              />
            </div>
          </div>

          {/* Decorative background glow */}
          <div
            aria-hidden
            className="absolute -right-28 -bottom-28 w-72 h-72 rounded-full opacity-30 bg-gradient-to-tr from-amber-400 to-indigo-400 blur-3xl mix-blend-screen"
          ></div>
        </div>

        {/* RIGHT SIDE (Form design only) */}
        <div className="p-10 bg-white">
          <form onSubmit={createAccount} className="max-w-md mx-auto">
            <h3 className="text-slate-900 text-2xl font-bold">
              Create your account
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Fill in the details to get started.
            </p>

            <div className="mt-4">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-800"
              >
                Full Name
              </label>
              <input
                name="name"
                id="name"
                type="text"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-4 focus:ring-emerald-100/50 transition text-black"
                placeholder="Enter Your name"
                autoComplete="off"
                onChange={handleUserInput}
                value={signupData.name}
              />
            </div>

            <div className="mt-3">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-800"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="off"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-4 focus:ring-emerald-100/50 transition text-black"
                placeholder="you@example.com"
                onChange={handleUserInput}
                value={signupData.email}
              />
            </div>

            <div className="mt-3">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-800"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 
                     focus:outline-none focus:ring-4 focus:ring-emerald-100/50 
                     transition text-black pr-10"
                  placeholder="Create a password"
                  onChange={handleUserInput}
                  value={signupData.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex text-xl items-center text-slate-500"
                >
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 w-full inline-flex items-center justify-center gap-3 rounded-lg px-4 py-3 bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-md text-slate-900 font-semibold hover:scale-[1.01] active:scale-100 transition"
            >
              Create account
            </button>

            <div className="mt-2 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link className="text-blue-600" to="/login">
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
