import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { LuBookUp2 } from "react-icons/lu";
import { BookOpen, Notebook, ArrowLeft } from "lucide-react";
import {
  DeleteLectureInfo,
  fetchCourseSubjects,
} from "../../Redux/Slices/CourseSlice";
import { PlayCircle } from "lucide-react";
import Notfound from "../../assets/Images/PageNotFound.png";


function LecturesAllInfo() {
  const { courseId, subjectId} = useParams();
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
      <p className="text-center mt-10 text-lg text-gray-600 animate-pulse">
        Loading course...
      </p>
    );

  const tabs = [
    { name: "Lectures", icon: BookOpen },
    { name: "Notices", icon: Notebook },
  ];

  return (
    <HomeLayout>
      <div className="w-full min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-900 bg-gray-800">
        {/* Tabs */}
        <div className="flex justify-between gap-3 border-b border-gray-200 mb-8 mt-5 pb-1">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm md:text-base font-medium rounded-t-lg transition-all duration-200
                ${
                  activeTab === tab.name
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"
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
                <button className="bg-green-700 p-2 rounded-md text-white flex justify-center items-center gap-1 active:scale-95 cursor-pointer active:bg-blue-700">
                  <LuBookUp2 className="w-5 h-5" /> Add Classes
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Tab Content */}
        <div className="bg-white px-6 rounded-2xl shadow-lg min-h-[250px] transition-all duration-300">
          {/* Lecture Section */}
          {activeTab === "Lectures" && (
            <div className="h-full p-4">
              {/* Check if lectures exist */}
              {lecturesInfo?.some(
                (subject) =>
                  subject?.subject === subjectId &&
                  subject?.lectures?.length > 0
              ) ? (
                lecturesInfo?.map(
                  (subject, idx) =>
                    subjectId === subject.subject && (
                      <div key={idx} className="flex flex-col gap-5 pt-3">
                        {subject?.lectures?.map((lecture, idx2) => (
                          <div
                            key={idx2}
                            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5"
                          >
                            {/* --- Header: Lecture Info --- */}
                            <div className="flex justify-between items-start">
                              <div className="flex items-center gap-4">
                                <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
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
                                  <h1 className="text-lg font-semibold text-gray-800">
                                    {idx2 + 1}. {lecture.title}
                                  </h1>
                                  <Link
                                    to={`/home/courses/${courseId}/${subjectId}/lecture/${lecture._id}`}
                                    className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"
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
                                  <button className="bg-green-700 text-white h-8 px-4 rounded-md active:scale-95 transition hover:bg-green-800">
                                    Update
                                  </button>
                                </Link>

                                <button
                                  onClick={
                                    () => handleDelete(lecture._id)
                                  }
                                  className="bg-red-600 text-white h-8 px-4 rounded-md active:scale-95 hover:bg-red-700"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>

                            {/* --- Divider --- */}
                            <div className="border-t my-4"></div>

                            {/* --- Classnote + Homework Section --- */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Classnote */}
                              <div className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
                                <div className="flex items-center justify-between">
                                  <h2 className="text-gray-700 font-medium flex items-center gap-2">
                                    <Notebook /> <span>Classnote</span>
                                  </h2>
                                  {lecture.classNote?.secure_url?.length > 0 ? (
                                    <a
                                      href={lecture.classNote.secure_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 text-sm font-medium text-gray-700 border border-gray-400 rounded-lg hover:bg-blue-50 transition"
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
                              <div className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
                                <div className="flex items-center justify-between">
                                  <h2 className="text-gray-700 font-medium flex items-center gap-2">
                                    <BookOpen /> <span>Homework</span>
                                  </h2>
                                  {lecture.homeWork?.secure_url?.length > 0 ? (
                                    <a
                                      href={lecture.homeWork.secure_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 text-sm font-medium text-gray-700 border border-gray-400 rounded-lg hover:bg-blue-50 transition"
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
                    )
                )
              ) : (
                // No Lectures Yet Message
                <div className="flex flex-col items-center justify-center h-[70vh] text-center text-gray-600">
                  <img
                    src={Notfound}
                    alt="no lectures"
                    className="w-32 h-32 mb-4 opacity-80"
                  />
                  <h2 className="text-xl font-semibold">
                    This course is not started yet
                  </h2>
                  <p className="text-sm text-gray-500 mt-2">
                    Please check back later when lectures are uploaded.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Classwork Section */}
          {activeTab === "Notices" && (
            <div className="h-full">
              <h1 className=" text-center pt-5 text-2xl font-bold">
                Hii There Good Morning!
              </h1>
              <h3 className="text-center pt-3 font-mono">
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
