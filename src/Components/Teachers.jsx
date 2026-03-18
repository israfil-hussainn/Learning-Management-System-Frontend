import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetTeacherDetails } from "../Redux/Slices/CourseSlice";
import { RiAccountCircle2Fill } from "react-icons/ri";

function Teachers({ teachers, title = "Know Your Teachers" }) {
  const { TeacherData } = useSelector((state) => state.course);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const dispatch = useDispatch();
  useEffect(() => {
    // If course-specific teachers are passed, no need to fetch global list
    if (Array.isArray(teachers)) return;
    dispatch(GetTeacherDetails());
  }, [dispatch, teachers]);

  const list = Array.isArray(teachers)
    ? teachers
    : Array.isArray(TeacherData)
      ? TeacherData.slice(0, 5)
      : [];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl mx-auto mt-10 bg-black/40 dark:bg-slate-800 rounded-3xl shadow-2xl p-6 md:p-10 teachers-main"
      >
        {/* Add Teacher */}

        <h1 className="text-3xl font-extrabold text-center border-b dark:border-slate-700 pb-2 w-1/2 mx-auto font-serif text-gray-400 dark:text-white teachers-title">
          {title}
        </h1>

        {/* Show Teacher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 min-h-auto teachers-grid">
          {list.length > 0 ? (
            list.map((teacher) => (
            <div
              key={teacher._id}
              className="bg-gray-800 dark:bg-slate-700 shadow-2xl rounded-2xl p-6 max-w-sm h-auto text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-transparent dark:border-slate-600 teacher-card"
            >
              {teacher?.avatar?.secure_url ? (
                <img
                  src={teacher?.avatar?.secure_url}
                  className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-indigo-400 dark:border-indigo-500 teacher-avatar"
                />
              ) : (
                <RiAccountCircle2Fill className="w-30 h-30 mx-auto rounded-full object-cover border-3 border-indigo-400 dark:border-indigo-500 teacher-avatar-fallback" />
              )}

              <h2 className="text-xl font-semibold mt-4 text-gray-200 dark:text-white teacher-name">
                {teacher.name || "Unknown"}
              </h2>
              <p className="text-gray-200 dark:text-slate-300 text-sm mt-1 teacher-experience">
                Experience:{" "}
                <span className="font-medium text-gray-200 dark:text-white teacher-experience-years">
                  {teacher.teacherExperience || "N/A"} Years
                </span>
              </p>
              <p className="text-gray-200 dark:text-slate-300 text-sm teacher-subject">
                Subject:{" "}
                <span className="font-medium text-gray-200 dark:text-white teacher-subject-name">
                  {teacher.teacherSubjects || "Unknown"}
                </span>
              </p>

              <button
                onClick={() => setSelectedTeacher(teacher)}
                className="mt-4 px-5 py-2 bg-indigo-900 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white rounded-lg shadow-md transition teacher-view-btn"
              >
                View Profile
              </button>
            </div>
          ))
          ) : (
            <p className="text-gray-600 dark:text-slate-300 text-sm no-teachers">No teachers assigned.</p>
          )}
        </div>

        <AnimatePresence>
          {selectedTeacher && (
            <motion.div
              className="fixed inset-0 w-full flex items-center justify-center z-50 teacher-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: -40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: -40 }}
                transition={{ duration: 0.25 }}
                className="relative bg-amber-900/40 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 w-full max-w-md text-center border border-gray-200 dark:border-slate-700 teacher-modal"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedTeacher(null)}
                  className="absolute top-3 right-3 text-gray-500 dark:text-slate-400 hover:text-black dark:hover:text-white text-xl teacher-modal-close"
                >
                  ✕
                </button>

                {/* Avatar */}
                {selectedTeacher?.avatar?.secure_url ? (
                  <img
                    src={selectedTeacher?.avatar?.secure_url}
                    className="w-40 h-40 mx-auto rounded-full object-cover border-3 border-indigo-400 dark:border-indigo-500 teacher-modal-avatar"
                  />
                ) : (
                  <RiAccountCircle2Fill className="w-40 h-40 mx-auto rounded-full object-cover teacher-modal-avatar-fallback" />
                )}

                {/* Name + Subject */}
                <h2 className="text-2xl font-bold mt-4 text-neutral-900 dark:text-white teacher-modal-name">
                  {selectedTeacher.name}
                </h2>
                <p className="text-neutral-900 font-bold dark:text-slate-400 text-sm mt-1 teacher-modal-subject">
                  {selectedTeacher.teacherSubjects || "No subject listed"}
                </p>

                {/* Bio */}
                <p className="mt-4 font-semibold text-gray-200 dark:text-slate-200 text-center whitespace-pre-line teacher-modal-bio">
                  {selectedTeacher.teacherBio || "No bio available."}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

export default Teachers;
