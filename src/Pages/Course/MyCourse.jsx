import { useDispatch, useSelector } from "react-redux";
import HomeLayout from "../../Layouts/HomeLayout";
import { GetUserCourse, getAllCourses } from "../../Redux/Slices/CourseSlice";
import { useEffect, useMemo, useState } from "react";
import CourseCard from "../../Components/CourseCard";
import BookImg from "../../assets/Images/books.png";
import { useNavigate } from "react-router-dom";

function MyCourse() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux State
  const { courseData, courses } = useSelector((state) => state.course);
  const role = useSelector((state) => state?.auth?.role);

  // Final course list based on role
  const finalCourses = role === "Admin" ? courseData : courses;

  const [search, setSearch] = useState("");

  const filteredCourses = useMemo(() => {
    const list = Array.isArray(finalCourses) ? finalCourses : [];
    const q = search.trim().toLowerCase();
    if (!q) return list;

    return list.filter((course) => {
      const name = String(course?.courseName || "").toLowerCase();
      const desc = String(course?.description || "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [finalCourses, search]);

  const hasAnyCourse = Array.isArray(finalCourses) && finalCourses.length > 0;

  // Fetch courses on mount
  useEffect(() => {
    if (role === "Admin") {
      dispatch(getAllCourses());
    } else {
      dispatch(GetUserCourse());
    }
  }, [dispatch, role]);

  return (
    <HomeLayout>
      {/* Back Button */}

      {hasAnyCourse ? (
        // -------------------- Course List --------------------
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                {role === "Admin" ? "All Courses" : "My Courses"}
              </h1>
              <p className="mt-2 text-slate-300">
                {role === "Admin"
                  ? "Manage and update your batches."
                  : "Continue learning from your purchased courses."}
              </p>
            </div>

            <div className="mt-8 mx-auto max-w-3xl">
              <div className="rounded-2xl border border-slate-700/60 bg-slate-900/40 backdrop-blur px-4 py-4 shadow-lg">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <label className="sr-only" htmlFor="mycourse-search">
                      Search courses
                    </label>
                    <input
                      id="mycourse-search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search in your courses..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-200 hover:bg-slate-900/60"
                  >
                    Clear
                  </button>
                </div>

                <div className="mt-3 text-sm text-slate-300">
                  {filteredCourses.length > 0 ? (
                    <span>
                      Showing <span className="font-semibold text-white">{filteredCourses.length}</span> courses
                    </span>
                  ) : (
                    <span>No matches — try another keyword.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-8">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <CourseCard key={course._id} data={course} />
                ))
              ) : (
                <div className="w-full flex flex-col items-center justify-center text-center py-16">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/4076/4076509.png"
                    alt="No Results"
                    className="w-28 h-28 mb-6 opacity-90"
                  />
                  <h2 className="text-2xl font-bold text-white">No Results Found</h2>
                  <p className="text-slate-300 mt-2">Try a different keyword or clear search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        // -------------------- Empty State --------------------
        <div className="w-full min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 shadow-inner p-6">
          {/* Illustration */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="No courses"
            className="w-28 h-28 mb-2 animate-bounce mt-10"
          />

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            {role === "Admin"
              ? "No Courses Available"
              : "No Purchased Courses Yet"}
          </h1>

          {/* Subtext */}
          <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
            {role === "Admin"
              ? "Start creating and publishing new courses to share knowledge with your students."
              : "Browse our wide collection of courses and kickstart your learning journey today!"}
          </p>

          {/* CTA */}
          {role !== "Admin" && (
            <button
              onClick={() => navigate("/home/courses")}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
            >
              Browse Courses
            </button>
          )}

          {/* Decorative Illustration */}
          <img
            src={BookImg}
            className="scale-130 w-48 mt-12 opacity-90 hover:scale-140 transition-transform duration-500"
          />
        </div>
      )}
    </HomeLayout>
  );
}

export default MyCourse;
