import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { useDispatch, useSelector } from "react-redux";
import { Folder, ArrowLeft } from "lucide-react";
import SubjectStudy from "./SubjectsStudy";
import { fetchCourseSubjects } from "../../Redux/Slices/CourseSlice";
import { motion, AnimatePresence } from "framer-motion";
import DescriptionPage from "../../Layouts/DescriptionPage";
import { getCourseById } from "../../Redux/Slices/CourseSlice";
import { FaBook, FaClock, FaCalendarAlt, FaHourglassEnd } from "react-icons/fa";
import ReviewPage from "../../Components/ReviewPage";
import Teachers from "../../Components/Teachers";

function StudyPage() {
  const { courseId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { courseName } = useSelector((state) => state.course);
  const { singleCourse } = useSelector((state) => state.course);

  useEffect(() => {
    if (courseId) {
      dispatch(fetchCourseSubjects(courseId));
      dispatch(getCourseById(courseId));
    }
  }, [courseId, dispatch]);

  function formatDate(date) {
    if (!date) return;
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Subjects", "Resources"];

  return (
    <HomeLayout>
      <div className="bg-gray-50 min-h-screen w-full text-gray-900 flex flex-col">
        {/* ================= HEADER ================= */}
        <header className="relative w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md py-5 text-center">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
          <h1 className="relative text-2xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg">
            {courseName || "Loading..."}
          </h1>
        </header>

        {/* ================= TAB NAVIGATION ================= */}
        <nav className="flex items-center justify-between gap-3 px-4 py-3 bg-white shadow-md sticky top-0 z-10">
          {/* 🔙 Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>

          {/* Tabs Centered */}
          <div className="flex justify-center gap-2 md:gap-3 flex-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
                  ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-indigo-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dummy space for balance */}
          <div className="w-[70px] sm:w-[90px]"></div>
        </nav>

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 p-2 md:p-3">
          <AnimatePresence mode="wait">
            {activeTab === "Overview" && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white/80 backdrop-blur-md shadow-md rounded-2xl flex flex-col items-center"
              >
                {/* for course Details */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="w-full max-w-5xl mt-10 bg-white rounded-3xl shadow-2xl p-6 md:p-10"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <FaClock className="text-indigo-500 text-lg" />
                      <p className="text-gray-700 font-medium">
                        Duration:{" "}
                        {singleCourse?.courseDuration ? (
                          <span className="font-semibold">
                            {singleCourse?.courseDuration}
                          </span>
                        ) : (
                          <span className="font-bold text-red-600">
                            Not Specified
                          </span>
                        )}
                        <span className="font-semibold">
                          {singleCourse?.courseDuration}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <FaCalendarAlt className="text-green-500 text-lg" />
                      <p className="text-gray-700 font-medium">
                        Start:{" "}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.startDate)}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <FaHourglassEnd className="text-red-500 text-lg" />
                      <p className="text-gray-700 font-medium">
                        End:{" "}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.endDate)}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <FaBook className="text-yellow-500 text-lg" />
                      <p className="text-gray-700 font-medium">
                        Validity:{""}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.courseValidity)}
                        </span>
                      </p>
                    </div>
                  </div>
                </motion.div>
                {/* for course features */}
                <Teachers />
                <DescriptionPage />
                <ReviewPage />
              </motion.section>
            )}

            {/* For subjects Tab */}

            {activeTab === "Subjects" && (
              <motion.section
                key="subjects"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white/80 backdrop-blur-md shadow-md rounded-2xl p-4 md:p-5"
              >
                <h2 className="text-xl md:text-2xl font-bold mb-6 text-indigo-700 flex items-center gap-2">
                  <Folder className="w-6 h-6 text-indigo-600" />
                  Subjects & Lectures
                </h2>
                <SubjectStudy />
              </motion.section>
            )}

            {activeTab === "Resources" && (
              <motion.section
                key="resources"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white/80 backdrop-blur-md shadow-md rounded-2xl p-6 md:p-8"
              >
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-indigo-700">
                  Learning Resources
                </h2>

                <div className="flex flex-col gap-5">
                  <div className="flex gap-5 bg-red-200 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold">
                      Download Your Ncert Books
                    </p>
                    <Link to="https://ncert.nic.in/textbook.php?ln=en">
                      <button className="bg-blue-600 rounded-md w-20 text-white font-light h-8 active:scale-97 cursor-pointer">
                        Download
                      </button>
                    </Link>
                  </div>

                  <div className="flex gap-5 bg-red-200 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold">
                      Read Online Any Books in Free
                    </p>
                    <Link to="https://books.google.com/?authuser=0">
                      <button className="bg-blue-600 rounded-md w-20 text-white font-light h-8 active:scale-97 cursor-pointer">
                        Download
                      </button>
                    </Link>
                  </div>

                  <div className="flex gap-5 bg-red-200 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold">
                      Download Any Books in Free
                    </p>
                    <Link to="https://openlibrary.org/">
                      <button className="bg-blue-600 rounded-md w-20 text-white font-light h-8 active:scale-97 cursor-pointer">
                        Download
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </HomeLayout>
  );
}
export default StudyPage;
