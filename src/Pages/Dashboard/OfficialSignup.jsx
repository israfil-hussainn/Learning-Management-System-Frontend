import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { OfficialSignup as OfficialAccountSignup } from "../../Redux/Slices/AuthSlice";
import toast from "react-hot-toast";
import { ArrowLeft, UserPlus, Shield, GraduationCap, Mail } from "lucide-react"; 
function OfficialSignup() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

   function handleUserInput(e) {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value,
    });
  }

  async function createAccountofficial(event) {
    event.preventDefault();

   if (
  !signupData.name ||
  !signupData.email ||
  !signupData.password ||
  signupData.role === "select"
) {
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

    const response = await dispatch(OfficialAccountSignup({
      name: signupData.name,
      email: signupData.email,
      password: signupData.password,
      role: signupData.role
    }));

      setSignupData({
        name: "",
        email: "",
        password: "",
        role: ""
      });
  }
  return (
    <AdminHomeLayout>
      <div className="min-h-screen bg-slate-950 px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
            
            {/* Left Side - Header & Info */}
            <div className="space-y-4 sm:space-y-6">
              {/* Header */}
              <div className="text-center lg:text-left">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto lg:mx-0 mb-4 sm:mb-6 shadow-xl">
                  <UserPlus className="text-white" size={32} />
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3">
                  Create Official Account
                </h1>
                <p className="text-slate-400 text-base sm:text-lg">
                  Add new administrators or teachers to your learning management platform with proper access privileges.
                </p>
              </div>

              {/* Feature Cards */}
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-800">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600/20 rounded-lg sm:rounded-xl flex items-center justify-center">
                      <Shield className="text-blue-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm sm:mb-1">Admin Access</h3>
                      <p className="text-slate-400 text-xs sm:text-sm">Full platform control</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-800">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-600/20 rounded-lg sm:rounded-xl flex items-center justify-center">
                      <GraduationCap className="text-green-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm sm:mb-1">Teacher Access</h3>
                      <p className="text-slate-400 text-xs sm:text-sm">Course management</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-800">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600/20 rounded-lg sm:rounded-xl flex items-center justify-center">
                      <Mail className="text-purple-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm sm:mb-1">Email Notifications</h3>
                      <p className="text-slate-400 text-xs sm:text-sm">Automatic updates</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 p-8">
              <form onSubmit={createAccountofficial} className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Account Information
                </h2>

                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <UserPlus className="text-slate-500" size={18} />
                    </div>
                    <input
                      name="name"
                      id="name"
                      type="text"
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="Enter full name"
                      autoComplete="off"
                      onChange={handleUserInput}
                      value={signupData.name}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <Mail className="text-slate-500" size={18} />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="off"
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="you@example.com"
                      onChange={handleUserInput}
                      value={signupData.email}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <UserPlus className="text-slate-500" size={18} />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className="w-full pl-10 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      placeholder="Create a strong password"
                      onChange={handleUserInput}
                      value={signupData.password}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </button>
                  </div>
                </div>

                {/* Role Field */}
                <div>
                  <label
                    htmlFor="role"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Account Role
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      {signupData.role === "Admin" ? (
                        <Shield className="text-slate-500" size={18} />
                      ) : (
                        <GraduationCap className="text-slate-500" size={18} />
                      )}
                    </div>
                    <select
                      id="role"
                      name="role"
                      onChange={handleUserInput}
                      value={signupData.role}
                      className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    >
                      <option value="select">Select Role</option>
                      <option value="Admin">Admin</option>
                      <option value="Teacher">Teacher</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-100 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-5 h-5" />
                  Create Official Account
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AdminHomeLayout>
  );
}

export default OfficialSignup;
