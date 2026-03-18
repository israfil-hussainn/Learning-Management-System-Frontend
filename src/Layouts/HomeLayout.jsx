import {
  FiMenu,
  FiHome,
  FiBook,
  FiInfo,
  FiPhone,
  FiLogOut,
} from "react-icons/fi";
import { GrUserAdmin } from "react-icons/gr";
import { AiFillCloseCircle } from "react-icons/ai";
import { FaUserCircle, FaBookReader } from "react-icons/fa";
import { BsPostcard } from "react-icons/bs";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ThemeToggle from "../Components/ThemeToggle";
import { logout } from "../Redux/Slices/AuthSlice";

function HomeLayout({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);
  const userData = useSelector((state) => state?.auth?.data);
  const role = useSelector((state) => state?.auth?.role);

  async function handleLogout(e) {
    e.preventDefault();
    const res = await dispatch(logout());
    if (res?.payload?.success) navigate("/");
  }

  function hideDrawer() {
    const element = document.getElementsByClassName("drawer-toggle");
    if (element.length > 0) element[0].checked = false;
  }

  return (
    <div className="min-h-[90vh]">
      {/* Drawer Start */}
      <div className="drawer absolute left-0 z-50 w-fit">
        <input id="my-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          <div className="flex items-center gap-3">
            {/* Menu button */}
            <label htmlFor="my-drawer" className="cursor-pointer relative">
              <FiMenu size="32px" className="font-bold text-white m-4" />
            </label>
            <ThemeToggle />
          </div>
        </div>

        <div className="drawer-side z-50">
          <label htmlFor="my-drawer" className="drawer-overlay"></label>

          <ul className="menu p-4 w-80 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-base-content flex flex-col min-h-screen rounded-r-md shadow-lg relative">
            {/* Close Button */}
            <li className="absolute right-2 top-2 z-50">
              <button
                onClick={hideDrawer}
                className="text-gray-200 hover:text-white transition-colors"
              >
                <AiFillCloseCircle size="24px" />
              </button>
            </li>

            {/* User Profile */}
            <li className="mb-4">
              <div className="flex items-center gap-4 px-4 py-5 rounded-xl transition-colors duration-200 hover:bg-gray-700 cursor-pointer">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-14 h-14 flex items-center justify-center">
                    {userData?.avatar?.secure_url ? (
                      <img src={userData.avatar.secure_url} alt="Profile" />
                    ) : (
                      <FaUserCircle className="w-14 h-14 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-lg text-white">
                    {userData?.name}
                  </span>
                  <span className="text-sm text-gray-400">
                    {userData?.email}
                  </span>
                  <Link to="/home/profile" onClick={hideDrawer}>
                    <span className="text-xs text-gray-500">View profile</span>
                  </Link>
                </div>
              </div>
            </li>

            {/* Navigation Links */}
            <li>
              <Link
                to="/home"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FiHome size={22} /> Home
              </Link>
            </li>

            {isLoggedIn && role === "Admin" && (
              <li>
                <Link
                  to="/home/admin/dashboard"
                  onClick={hideDrawer}
                  className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
                >
                  <GrUserAdmin size={22} /> Admin
                </Link>
              </li>
            )}

            <li>
              <Link
                to="/home/study"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FaBookReader size={22} /> Study
              </Link>
            </li>

            <li>
              <Link
                to="/home/courses"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FiBook size={22} /> Courses
              </Link>
            </li>

            <li>
              <Link
                to="/home/post-doubt-and-solution"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <BsPostcard size={22} /> Post Doubt
              </Link>
            </li>

            <li>
              <Link
                to="/about-us"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FiInfo size={22} /> About Us
              </Link>
            </li>

            <li>
              <Link
                to="/contact-us"
                onClick={hideDrawer}
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FiPhone size={22} /> Contact Us
              </Link>
            </li>

            {/* Spacer keeps logout at bottom always */}
            <div className="flex-grow"></div>

            {isLoggedIn && (
              <li className="mb-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-600/20 transition-all w-full font-semibold text-lg"
                >
                  <FiLogOut size={22} /> Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Main Content */}
      {children}
    </div>
  );
}

export default HomeLayout;
