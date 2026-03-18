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

  const { courseName, singleCourse, subjects } = useSelector(
    (state) => state.course,
  );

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

  function getDurationParts(start, validity) {
    if (!start || !validity) return null;

    const from = new Date(start);
    const to = new Date(validity);

    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
      return null;
    }

    let totalMonths =
      (to.getFullYear() - from.getFullYear()) * 12 +
      (to.getMonth() - from.getMonth());

    if (to.getDate() < from.getDate()) totalMonths -= 1;

    if (totalMonths <= 0) return null;

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const parts = [];
    if (years > 0) parts.push(`${years} year${years > 1 ? "s" : ""}`);
    if (months > 0) parts.push(`${months} month${months > 1 ? "s" : ""}`);

    return {
      text: parts.join(" ") || `${totalMonths} months`,
      totalMonths,
    };
  }

  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Subjects", "Resources"];

  return (
    <HomeLayout>
      <div className="bg-gray-700 dark:bg-slate-950 min-h-screen w-full text-gray-900 dark:text-white flex flex-col study-page-main">
        {/* ================= HEADER ================= */}
        <header className="relative w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md py-5 text-center study-page-header">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
          <h1 className="relative text-2xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg study-page-title">
            {courseName || "Loading..."}
          </h1>
        </header>

        {/* ================= TAB NAVIGATION ================= */}
        <nav className="flex items-center justify-between gap-3 px-4 py-3 dark:bg-slate-800 shadow-md sticky top-0 z-10 study-page-nav">
          {/* 🔙 Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 dark:bg-slate-700 text-gray-400 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-slate-600 hover:text-indigo-600 dark:hover:text-white transition text-sm md:text-base study-page-back-btn"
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
                className={`px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 study-page-tab ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md scale-105"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-slate-600"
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
        <main className="flex-1 p-2 md:p-3 study-page-main">
          <AnimatePresence mode="wait">
            {activeTab === "Overview" && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-5xl mx-auto p-4 md:p-6 bg-gray-800 dark:bg-slate-800 rounded-2xl shadow-xl study-page-content flex flex-col items-center"
              >
                {/* for course Details */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="w-full max-w-5xl mt-10 rounded-3xl shadow-2xl p-6 md:p-10  bg-black/35 dark:bg-slate-800 study-page-content"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-white">
                    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 rounded-xl">
                      <FaClock className="text-indigo-500 dark:text-indigo-400 text-lg" />
                      <p className=" dark:text-slate-300 font-medium">
                        Duration:{" "}
                        {(() => {
                          const duration = getDurationParts(
                            singleCourse?.startDate,
                            singleCourse?.courseValidity,
                          );

                          if (!duration) {
                            return (
                              <span className="font-bold text-red-600 dark:text-red-400">
                                Not Specified
                              </span>
                            );
                          }

                          return (
                            <>
                              <span className="font-semibold">
                                {duration.text}
                              </span>
                              <span className="ml-2 inline-flex items-center rounded-md bg-indigo-400 dark:bg-indigo-900/30 px-2 py-0.5 text-sm font-extrabold text-indigo-50 dark:text-indigo-300 ring-indigo-200 dark:ring-indigo-700">
                                {duration.totalMonths} months
                              </span>
                            </>
                          );
                        })()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 rounded-xl ">
                      <FaCalendarAlt className="text-green-500 dark:text-green-400 text-lg" />
                      <p className=" dark:text-slate-300 font-medium">
                        Start:{" "}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.startDate)}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 rounded-xl">
                      <FaHourglassEnd className="text-red-500 dark:text-red-400 text-lg" />
                      <p className=" dark:text-slate-300 font-medium">
                        End:{" "}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.endDate)}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 rounded-xl">
                      <FaBook className="text-yellow-500 dark:text-yellow-400 text-lg" />
                      <p className=" dark:text-slate-300 font-medium">
                        Validity:{""}
                        <span className="font-semibold">
                          {formatDate(singleCourse?.courseValidity)}
                        </span>
                      </p>
                    </div>
                  </div>
                </motion.div>
                {/* for course teachers + features */}
                <Teachers
                  teachers={
                    Array.isArray(singleCourse?.instructors)
                      ? singleCourse.instructors
                      : []
                  }
                  title="Course Teachers"
                />
                

                <motion.section
                initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full max-w-5xl mx-auto mt-10 bg-black/35 dark:bg-slate-800 rounded-3xl shadow-2xl review-page-main"
              > 
              <DescriptionPage>
                  {singleCourse?.description && (
                    <div className="w-full max-w-5xl mx-auto mt-8 dark:bg-slate-800 rounded-3xl shadow-2xl p-6 md:p-10">
                      <h2 className="text-2xl font-bold text-white dark:text-white mb-4">
                        About this course
                      </h2>
                      <p className="text-white dark:text-slate-300 whitespace-pre-line">
                        {singleCourse.description}
                      </p>

                      {Array.isArray(singleCourse?.learningOutcomes) &&
                        singleCourse.learningOutcomes.length > 0 && (
                          <div className="mt-6">
                            <h3 className="text-xl font-bold text-white dark:text-white mb-2">
                              What you&apos;ll learn
                            </h3>
                            <ul className="list-disc pl-5 space-y-1 text-white dark:text-slate-300">
                              {singleCourse.learningOutcomes.map(
                                (item, idx) => (
                                  <li key={idx}>{item}</li>
                                ),
                              )}
                            </ul>
                          </div>
                        )}

                      {Array.isArray(singleCourse?.courseIncludes) &&
                        singleCourse.courseIncludes.length > 0 && (
                          <div className="mt-6">
                            <h3 className="text-xl font-bold text-white dark:text-white mb-2">
                              This course includes
                            </h3>
                            <ul className="list-disc pl-5 space-y-1 text-white dark:text-slate-300">
                              {singleCourse.courseIncludes.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>
                  )}
                </DescriptionPage>
              </motion.section>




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
                className="w-full max-w-7xl mx-auto subjects-section "
              >
                <div className=" dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-200 dark:border-slate-700 p-6 md:p-8 ">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white dark:text-white flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <Folder className="w-5 h-5 text-white" />
                        </div>
                        Subjects & Lectures
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300">
                        Select a subject to view and manage its lectures
                      </p>
                    </div>

                    {Array.isArray(subjects) && (
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 px-4 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-700/60 ">
                          <Folder className="w-4 h-4 mr-2" />
                          {subjects.length} subject
                          {subjects.length === 1 ? "" : "s"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Subjects Grid */}
                  <div className="subjects-grid-container">
                    <SubjectStudy embedded />
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === "Resources" && (
              <motion.section
                key="resources"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className=" dark:bg-slate-800/80 backdrop-blur-md shadow-md rounded-2xl p-6 md:p-8"
              >
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-white dark:text-indigo-400">
                  Learning Resources
                </h2>

                <div className="flex flex-col gap-5">
                  <div className="flex gap-5 bg-red-200 dark:bg-red-900/50 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold text-gray-900 dark:text-white">
                      Download Your Ncert Books
                    </p>
                    <Link to="https://ncert.nic.in/textbook.php?ln=en">
                      <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 rounded-md w-20 text-white font-semibold h-8 active:scale-97 cursor-pointer">
                        Download
                      </button>
                    </Link>
                  </div>

                  <div className="flex gap-5 bg-red-200 dark:bg-red-900/50 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold text-gray-900 dark:text-white">
                      Read Online Any Books in Free
                    </p>
                    <Link to="https://books.google.com/?authuser=0">
                      <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 rounded-md w-20 text-white font-semibold h-8 active:scale-97 cursor-pointer">
                        Download
                      </button>
                    </Link>
                  </div>

                  <div className="flex gap-5 bg-red-200 dark:bg-red-900/50 p-2 items-center justify-between w-1/3 rounded-xl">
                    <p className="text-md font-semibold text-gray-900 dark:text-white">
                      Download Any Books in Free
                    </p>
                    <Link to="https://openlibrary.org/">
                      <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 rounded-md w-20 text-white font-semibold h-8 active:scale-97 cursor-pointer">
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
