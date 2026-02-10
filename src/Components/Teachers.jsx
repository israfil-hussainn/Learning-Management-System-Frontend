import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetTeacherDetails } from "../Redux/Slices/CourseSlice";
import { RiAccountCircle2Fill } from "react-icons/ri";

function Teachers() {
  const { TeacherData } = useSelector((state) => state.course);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(GetTeacherDetails());
  }, [dispatch]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl mx-auto mt-10 bg-white rounded-3xl shadow-2xl p-6 md:p-10"
      >
        {/* Add Teacher */}

        <h1 className="text-3xl font-extrabold text-center border-b pb-2 w-1/2 mx-auto font-serif">
          Know Your Teachers
        </h1>

        {/* Show Teacher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 min-h-auto">
          {TeacherData?.slice(0, 5).map((teacher) => (
            <div
              key={teacher._id}
              className="bg-white shadow-2xl rounded-2xl p-6 max-w-sm h-auto text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {teacher?.avatar?.secure_url ? (
                <img
                  src={teacher?.avatar?.secure_url}
                  className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-indigo-400"
                />
              ) : (
                <RiAccountCircle2Fill className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-indigo-400" />
              )}

              <h2 className="text-xl font-semibold mt-4 text-gray-800">
                {teacher.name || "Unknown"}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Experience:{" "}
                <span className="font-medium text-gray-800">
                  {teacher.teacherExperience || "N/A"} Years
                </span>
              </p>
              <p className="text-gray-600 text-sm">
                Subject:{" "}
                <span className="font-medium text-gray-800">
                  {teacher.teacherSubjects || "Unknown"}
                </span>
              </p>

              <button
                onClick={() => setSelectedTeacher(teacher)}
                className="mt-4 px-5 py-2 bg-indigo-500 text-white rounded-lg shadow-md hover:bg-indigo-600 transition"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {selectedTeacher && (
            <motion.div
              className="absolute left-0 top-0 w-full flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background: "transparent",
                backdropFilter: "none",
                height: "60vh",
                position: "absolute",
                top: `${window.scrollY}px`,
              }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: -40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: -40 }}
                transition={{ duration: 0.25 }}
                className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 w-full max-w-md text-center border border-gray-200"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedTeacher(null)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
                >
                  ✕
                </button>

                {/* Avatar */}
                {selectedTeacher?.avatar?.secure_url ? (
                  <img
                    src={selectedTeacher?.avatar?.secure_url}
                    className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-indigo-400"
                  />
                ) : (
                  <RiAccountCircle2Fill className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-indigo-400" />
                )}

                {/* Name + Subject */}
                <h2 className="text-2xl font-semibold mt-4 text-gray-800">
                  {selectedTeacher.name}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  {selectedTeacher.teacherSubjects || "No subject listed"}
                </p>

                {/* Bio */}
                <p className="mt-4 text-gray-700 text-left whitespace-pre-line">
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
