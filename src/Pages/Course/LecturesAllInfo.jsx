import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { LuBookUp2 } from "react-icons/lu";
import { BookOpen, Notebook } from "lucide-react";
import {
  DeleteLectureInfo,
  fetchCourseSubjects,
} from "../../Redux/Slices/CourseSlice";
import { PlayCircle } from "lucide-react";
import Notfound from "../../assets/Images/PageNotFound.png";

function LecturesAllInfo() {
  const { courseId, subjectId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { lecturesInfo, subjects } = useSelector((state) => state.course);
  const [activeTab, setActiveTab] = useState("Lectures");
  const role = useSelector((state) => state?.auth?.role);
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

  useEffect(() => {
    if (courseId) {
      dispatch(fetchCourseSubjects(courseId));
    }
  }, [courseId, dispatch]);

  //for delete lecture
  const handleDelete = (lectureId) => {
    dispatch(DeleteLectureInfo({ courseId, subjectId, lectureId }));
  };

  if (!subjects)
    return (
      <p className="text-center mt-10 text-lg text-gray-600 dark:text-slate-300 animate-pulse">
        Loading course...
      </p>
    );

  const tabs = [
    { name: "Lectures", icon: BookOpen },
    { name: "Notices", icon: Notebook },
  ];

  return (
    <HomeLayout>
      <div className="w-full min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-900 dark:text-slate-100 bg-gray-800 dark:bg-slate-950 lectures-all-info-main">
        {/* Tabs */}
        <div className="flex justify-between gap-3 border-b border-gray-200 dark:border-slate-700 mb-8 mt-5 pb-1 lectures-all-info-nav">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm md:text-base font-medium rounded-t-lg border-2 border-transparent transition-all duration-200 lectures-all-info-tab ${
                    activeTab === tab.name
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-gray-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  {tab.name}
                </button>
              );
            })}
          </div>
          {isLoggedIn && role === "Admin" && (
            <div>
              <Link
                to={`/home/courses/view/${courseId}/${subjectId}/add-lecture`}
              >
                <button className="bg-green-700 p-2 rounded-md text-white flex justify-center items-center gap-1 active:scale-95 cursor-pointer active:bg-blue-700 lectures-all-info-add-btn">
                  <LuBookUp2 className="w-5 h-5" /> Add Classes
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Tab Content */}
        <div className="bg-black/35 dark:bg-slate-900 px-6 rounded-2xl shadow-lg min-h-[250px] transition-all duration-300 lectures-all-info-content">
          {/* Lecture Section */}
          {activeTab === "Lectures" && (
            <div className="h-full p-4 lectures-all-info-section">
              {/* Check if lectures exist */}
              {lecturesInfo?.some(
                (subject) =>
                  subject?.subject === subjectId &&
                  subject?.lectures?.length > 0,
              ) ? (
                lecturesInfo?.map(
                  (subject, idx) =>
                    subjectId === subject.subject && (
                      <div key={idx} className="flex flex-col gap-5 pt-3">
                        {subject?.lectures?.map((lecture, idx2) => (
                          <div
                            key={idx2}
                            className="bg-gray-800 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5 lectures-all-info-card"
                          >
                            {/* --- Header: Lecture Info --- */}
                            <div className="flex justify-between items-start">
                              <div className="flex items-center gap-4">
                                <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden shadow-sm lectures-all-info-thumbnail">
                                  <img
                                    src="https://img.icons8.com/fluency/96/video-playlist.png"
                                    alt="thumbnail"
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                    <PlayCircle className="w-8 h-8 text-white" />
                                  </div>
                                </div>

                                <div className="flex flex-col">
                                  <h1 className="text-lg font-semibold text-gray-800 dark:text-slate-100 lectures-all-info-title">
                                    {idx2 + 1}. {lecture.title}
                                  </h1>
                                  <Link
                                    to={`/home/courses/${courseId}/${subjectId}/lecture/${lecture._id}`}
                                    className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1 lectures-all-info-link"
                                  >
                                    Watch Lecture
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-4 w-4"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>

                              {/* --- CRUD Buttons --- */}
                              <div className="flex gap-2">
                                <Link
                                  to={`/home/courses/view/${courseId}/${subjectId}/${lecture?._id}/update-lecture`}
                                >
                                  <button className="bg-green-700 text-white h-8 px-4 rounded-md active:scale-95 transition hover:bg-green-800 lectures-all-info-update-btn">
                                    Update
                                  </button>
                                </Link>

                                <button
                                  onClick={() => handleDelete(lecture._id)}
                                  className="bg-red-600 text-white h-8 px-4 rounded-md active:scale-95 hover:bg-red-700 lectures-all-info-delete-btn"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>

                            {/* --- Divider --- */}
                            <div className="border-t my-4 lectures-all-info-divider"></div>

                            {/* --- Classnote + Homework Section --- */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Classnote */}
                              <div className="p-3 bg-gray-900 dark:bg-slate-800 rounded-xl hover:bg-gray-200 dark:hover:bg-slate-700 transition-all lectures-all-info-classnote">
                                <div className="flex items-center justify-between">
                                  <h2 className="text-gray-700 dark:text-slate-200 font-medium flex items-center gap-2 lectures-all-info-label">
                                    <Notebook /> <span>Classnote</span>
                                  </h2>
                                  {lecture.classNote?.secure_url?.length > 0 ? (
                                    <a
                                      href={lecture.classNote.secure_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 text-sm font-medium text-gray-700 dark:text-slate-200 border border-gray-400 dark:border-slate-600 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700 transition"
                                    >
                                      Open PDF
                                    </a>
                                  ) : (
                                    <span className="text-sm bg-gray-600 text-white px-2 py-1 rounded-md">
                                      Not Uploaded
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Homework */}
                              <div className="p-3 bg-gray-900 dark:bg-slate-800 rounded-xl hover:bg-gray-200 dark:hover:bg-slate-700 transition-all">
                                <div className="flex items-center justify-between">
                                  <h2 className="text-gray-700 dark:text-slate-200 font-medium flex items-center gap-2">
                                    <BookOpen /> <span>Homework</span>
                                  </h2>
                                  {lecture.homeWork?.secure_url?.length > 0 ? (
                                    <a
                                      href={lecture.homeWork.secure_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 text-sm font-medium text-gray-700 dark:text-slate-200 border border-gray-400 dark:border-slate-600 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700 transition"
                                    >
                                      Open PDF
                                    </a>
                                  ) : (
                                    <span className="text-sm bg-gray-600 text-white px-2 py-1 rounded-md">
                                      Not Uploaded
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ),
                )
              ) : (
                // No Lectures Yet Message
                <div className="flex flex-col items-center justify-center h-[70vh] text-center text-gray-600 dark:text-slate-300 lectures-all-info-empty">
                  <img
                    src={Notfound}
                    alt="no lectures"
                    className="w-32 h-32 mb-4 opacity-80 lectures-all-info-empty-img"
                  />
                  <h2 className="text-xl font-semibold lectures-all-info-empty-title">
                    This course is not started yet
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mt-2 lectures-all-info-empty-text">
                    Please check back later when lectures are uploaded.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "Notices" && (
            <div className="h-full lectures-all-info-notices text-white">
              <h1 className="text-center pt-5 text-2xl font-bold lectures-all-info-notices-title">
                Hii Students There is No Notice Today For this Subject!
              </h1>
              <h3 className="text-center pt-3 font-mono lectures-all-info-notices-text">
                There is no Notice Today
              </h3>
            </div>
          )}
        </div>
      </div>
    </HomeLayout>
  );
}

export default LecturesAllInfo;
