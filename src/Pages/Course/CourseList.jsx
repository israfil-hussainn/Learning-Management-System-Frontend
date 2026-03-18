import { useDispatch, useSelector } from "react-redux";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";
import { useEffect, useState } from "react";

import CourseCard from "../../Components/CourseCard";
import HomeLayout from "../../Layouts/HomeLayout";

function CourseList() {
  const dispatch = useDispatch();

  // Redux state -> courseSlice se aa raha hai
  const { courseData } = useSelector((state) => state.course);

  const [search, setSearch] = useState("");
  const [courseType, setCourseType] = useState("All");

  // -------------------- Fetch Courses (supports search) --------------------
  useEffect(() => {
    const trimmed = search.trim();
    const params = {};

    if (trimmed) params.q = trimmed;
    if (courseType === "Free" || courseType === "Premium") params.type = courseType;

    // initial load without debounce
    if (!trimmed && courseType === "All") {
      dispatch(getAllCourses());
      return;
    }

    const timer = setTimeout(() => {
      dispatch(getAllCourses(params));
    }, 350);

    return () => clearTimeout(timer);
  }, [dispatch, search, courseType]);

  return (
    <HomeLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Browse Courses
            </h1>
            <p className="mt-2 text-slate-300">
              Choose a batch and start learning.
            </p>
          </div>

          <div className="mt-8 mx-auto max-w-3xl">
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/40 backdrop-blur px-4 py-4 shadow-lg course-list-card">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <label className="sr-only" htmlFor="course-search">
                    Search courses
                  </label>
                  <input
                    id="course-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search courses by name or keyword..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 course-list-input"
                  />
                </div>

                <div className="flex gap-3">
                  <select
                    value={courseType}
                    onChange={(e) => setCourseType(e.target.value)}
                    className="rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-3 text-white outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 course-list-select"
                  >
                    <option value="All">All</option>
                    <option value="Free">Free</option>
                    <option value="Premium">Premium</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCourseType("All");
                    }}
                    className="rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-200 hover:bg-slate-900/60 course-list-button"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-3 text-sm text-slate-300">
                {courseData && courseData.length > 0 ? (
                  <span>
                    Showing <span className="font-semibold text-white">{courseData.length}</span> courses
                  </span>
                ) : (
                  <span>
                    {search.trim() || courseType !== "All"
                      ? "No matches yet — try another keyword."
                      : "Tip: search by course name."}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-10">
            {/* -------------------- Show Courses -------------------- */}
            {courseData && courseData.length > 0 ? (
              courseData.map((elements) => (
                <CourseCard key={elements._id} data={elements} />
              ))
            ) : (
              // -------------------- Empty State --------------------
              <div className="w-full flex flex-col items-center justify-center text-center py-16">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4076/4076509.png"
                  alt="No Courses"
                  className="w-32 h-32 mb-6 opacity-90"
                />
                <h2 className="text-2xl font-bold text-white">
                  {search.trim() || courseType !== "All"
                    ? "No Results Found"
                    : "No Courses Available"}
                </h2>
                <p className="text-slate-300 mt-2">
                  {search.trim() || courseType !== "All"
                    ? "Try a different keyword or reset filters."
                    : "Please check back later or contact support."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}

export default CourseList;
