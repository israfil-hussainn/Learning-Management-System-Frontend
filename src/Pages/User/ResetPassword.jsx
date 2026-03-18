import { useState } from "react";
import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { resetPassword as resetPassword } from "../../Redux/Slices/AuthSlice";
import toast from "react-hot-toast";

function ResetPassword() {
  const { token } = useParams();           
  const dispatch = useDispatch();
  const navigate = useNavigate();        

  const [formData, setFormData] = useState({
    password: "",
  });

  const [message, setMessage] = useState(""); 

  // Input handle karna
  function handleUserInput(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await dispatch(
        resetPassword({
          token,                   
          password: formData.password,
        })
      );

      if (res.payload?.success) {
        setMessage("Password reset successful! Please login.");
        setFormData({ password: "" }); 
      } else {
        setMessage(res.payload?.message || "Something went wrong");
      }
      toast.success("Password Reset Successfully ")
      navigate("/login")
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 via-blue-100 to-purple-400 p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 sm:p-10">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-slate-100 text-center mb-2">
          Reset Password
        </h2>
        <p className="text-gray-500 dark:text-slate-400 text-center mb-6">
          Please enter your new password below.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-600 dark:text-slate-300 mb-1"
            >
              New Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleUserInput}
              required
              placeholder="Enter new password"
              className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500/30 focus:outline-none text-black dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-200"
          >
            Reset Password
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center text-green-600 mt-4 font-medium">{message}</p>
        )}

        {/* Back to login */}
        <p className="text-center text-sm text-gray-500 dark:text-slate-400 mt-6">
          Remembered your password?{" "}
          <span
            onClick={() => navigate(-1)}
            className="text-blue-500 dark:text-blue-400 hover:underline font-medium cursor-pointer"
          >
            Back to Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default ResetPassword;
