import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { googleLogin, login } from "../Redux/Slices/AuthSlice";
import { useState } from "react";
import toast from "react-hot-toast";
import { GoogleLogin, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  }

  async function onLogin(event) {
    event.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error("Please fill all the details");
      return;
    }

    const res = await dispatch(login(loginData));
    if (res?.payload?.success) navigate("/home");

    setLoginData({ email: "", password: "" });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-black px-6">
      <div className="max-w-5xl w-full bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="relative p-10 flex flex-col justify-center bg-gradient-to-b from-indigo-700 to-indigo-900 text-white">
          <h2 className="text-3xl font-bold">Welcome Back</h2>
          <p className="mt-4 text-indigo-100/90 leading-relaxed">
            Sign in to your account to access your dashboard, manage your
            projects, and enjoy premium features crafted just for you.
          </p>

          {/* Social login buttons */}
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
                theme="outline"
                size="large"
                shape="pill"
                text="continue_with"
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
          <form onSubmit={onLogin} className="max-w-md mx-auto">
            <h3 className="text-slate-900 text-2xl font-bold">
              Sign in to your account
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Enter your credentials below.
            </p>

            <div className="mt-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-800"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100/50 transition text-black"
                placeholder="you@example.com"
                autoComplete="off"
                onChange={handleUserInput}
                value={loginData.email}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-800"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100/50 transition text-black"
                placeholder="Enter your password"
                onChange={handleUserInput}
                value={loginData.password}
              />
            </div>

            <div className="text-blue-700 mt-2 font-semibold">
              <Link to="/forget-password">
                <h3 className="hover:text-blue-800">Forgot Password ?</h3>
              </Link>
            </div>

            <button
              type="submit"
              className="mt-4 w-full inline-flex items-center justify-center gap-3 rounded-lg px-4 py-3 bg-gradient-to-r from-indigo-400 to-indigo-600 shadow-md text-slate-900 font-semibold hover:scale-[1.01] active:scale-100 transition"
            >
              Sign in
            </button>

            <div className="mt-6 text-center text-sm text-slate-500">
              Don’t have an account?{" "}
              <Link className="text-blue-700" to="/signup">
                Create one
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
