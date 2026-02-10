import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { OfficialSignup as OfficialAccountSignup } from "../../Redux/Slices/AuthSlice";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react"; 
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-slate-900 to-black px-6">
        <div className="max-w-2xl  w-full bg-white/5 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden r">

          {/* RIGHT SIDE (Form design only) */}
          <div className="p-6 bg-white ">
            <form onSubmit={createAccountofficial} className="max-w-md mx-auto">
              <h3 className="text-slate-900 text-2xl font-bold">
                Create Officials account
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

              <div className="mt-3">
                <label
                  htmlFor="role"
                  className="block text-sm font-medium text-slate-800"
                >
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  onChange={handleUserInput}
                  value={signupData.role}
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-slate-200 
               focus:outline-none focus:ring-4 focus:ring-emerald-100/50 
               transition text-black"
                >
                  <option value="select">Select</option>
                  <option value="Admin">Admin</option>
                  <option value="Teacher">Teacher</option>
                </select>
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
    </AdminHomeLayout>
  );
}

export default OfficialSignup;
