import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ForgotPassword as forrgetPasswordLink } from "../../Redux/Slices/AuthSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

function ForgotPassword() {
    
  const navigate = useNavigate()
  const dispatch = useDispatch()

    const [formData, setFormData] = useState({
    email: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

    const handleSave = async (e) => {
      e.preventDefault();
      const data = new FormData();
  
      try {
       const hii = await dispatch(
          forrgetPasswordLink({
            email: formData.email
          })
        );
        toast.success("Check your Account We sent an Email ")
        setFormData({ email: "" });
      } catch (error) {
        console.log(error);
      }
    };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-500 via-purple-300 to-gray-600 p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 sm:p-10">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-slate-100 text-center mb-2">
          Forgot Password?
        </h2>
        <p className="text-gray-500 dark:text-slate-400 text-center mb-6">
          Don’t worry! Enter your email and we’ll send you a reset link.
        </p>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-600 dark:text-slate-300 mb-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleUserInput}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500/30 focus:outline-none text-black dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-200"
          >
            Send Reset Link
          </button>
        </form>

        {/* Back to login */}
        <p className="text-center text-sm text-gray-500 dark:text-slate-400 mt-6">
          Remembered your password?{" "}
          <a onClick={() => navigate(-1)} className="text-blue-500 dark:text-blue-400 hover:underline font-medium cursor-pointer">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
