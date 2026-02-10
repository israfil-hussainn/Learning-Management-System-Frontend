import {
  FiMenu,
  FiHome,
  FiLogOut,
} from "react-icons/fi";
import { SiGnuprivacyguard } from "react-icons/si";
import { AiFillCloseCircle } from "react-icons/ai";
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { IoCreateOutline } from "react-icons/io5";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../Redux/Slices/AuthSlice";
import { AdditiveAnimationBlendMode } from "three";

function AdminHomeLayout({ children, data }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //for checking user is logged in or not
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

  //for checking users role
  const role = useSelector((state) => state?.auth?.role);

    //for take user normal data from req.user
  const userData = useSelector((state) => state?.auth?.data);

  //for logout function
  async function handleLogout(e){
    e.preventDefault()

    const res = await dispatch(logout())
    if(res?.payload?.success)
    navigate("/")
  }

  function hideDrawer() {
    const element = document.getElementsByClassName("drawer-toggle");
    if (element.length > 0) element[0].checked = false;
  }

  return (
    <div className="min-h-[90vh]">
      <div className="drawer absolute left-0 z-50 w-fit">
        <input id="my-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          <label htmlFor="my-drawer" className="cursor-pointer relative">
            <FiMenu size="32px" className="font-bold text-white m-4" />
          </label>
        </div>

        <div className="drawer-side">
          <label htmlFor="my-drawer" className="drawer-overlay hidden"></label>

          <ul className="menu p-4 w-80 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-base-content relative flex flex-col h-full rounded-r-md shadow-lg">
            {/* Menu Items Start from here */}

            {/* Close Button */}
            <li className="w-fit absolute right-2 top-2 z-50">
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
                    ):(
                        <FaUserCircle className="w-14 h-14" />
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
                  <Link to="/home/profile">
                    <span className="text-xs text-gray-500">View profile</span>
                  </Link>
                </div>
              </div>
            </li>

            {/* Admin DashBoard */}
            <li>
              <Link
                to="/home/admin/dashboard"
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <MdOutlineDashboardCustomize size={22} /> Admin Dashboard
              </Link>
            </li>

            {/* Home Route */}
            <li>
              <Link
                to="/home"
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <FiHome size={22} /> Home
              </Link>
            </li>
            {/* Official Login */}
            <li>
              <Link
                to="/home/admin/official-signup"
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <SiGnuprivacyguard size={25} /> Create Official Account
              </Link>
            </li>

            {/* Create Course Route */}
             <li>
              <Link
                to="/home/admin/create-course"
                className="flex items-center gap-4 hover:bg-gray-700 rounded-xl px-4 py-3 transition-all text-white text-lg font-medium"
              >
                <IoCreateOutline size={25} /> Create Course
              </Link>
            </li>

            {/* Spacer */}
            <div className="mt-auto"></div>

            {/* Logout */}
            {isLoggedIn && (
              <li>
                <button className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-600/20 transition-all w-full font-semibold text-lg">
                  <Link  onClick={handleLogout}><FiLogOut size={22} /> Logout</Link>
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      {children}
    </div>
  );
}

export default AdminHomeLayout;
