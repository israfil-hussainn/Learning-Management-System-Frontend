import { useEffect, useState } from "react";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout";
import { GetUserCount, GetUserDetails } from "../../Redux/Slices/AdminSlice";
import { useDispatch, useSelector } from "react-redux";
import SearchedUser from "./SearchedUser";

function AdminDash() {
  // ✅ Destructure both stats and searchedUser
  const { userData } = useSelector((state) => state.users);

  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  useEffect(() => {
    dispatch(GetUserCount());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting email:", email);
    if (!email.trim()) {
      alert("Please enter an email");
      return;
    }
    dispatch(GetUserDetails(email));
  };

  return (
    <AdminHomeLayout>
      <div className="bg-gray-900 min-h-screen text-white px-6 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            Admin <span className="text-amber-500">Dashboard</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Overview of platform statistics and management tools
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Students
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.studentCount || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Teachers
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.teacherCount || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Admins
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.adminCount || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Courses 
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.courseCount || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Courses Bought
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.ordersLength || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Paid Courses
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.PaidCourseCount || "Not Specified"}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">
              Total Free Courses
            </h3>
            <p className="text-4xl font-bold text-amber-500">
              {userData?.FreeCourseCount || "Nota Specified"}
            </p>
          </div>

          
        </div>

        {/* Search Section */}
        <div className="max-w-3xl mx-auto bg-gray-800 p-5 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-3 text-amber-400">
            Search User by Email
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="flex gap-3">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address..."
                className="flex-1 px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-5 py-2 rounded-md transition-all"
              >
                Search
              </button>
            </div>
          </form>

          {/* ✅ Show searched user if found */}
  <SearchedUser/>
        </div>
      </div>
    </AdminHomeLayout>
  );
}

export default AdminDash;
