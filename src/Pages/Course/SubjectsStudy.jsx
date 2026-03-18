import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Folder } from "lucide-react";
import { motion } from "framer-motion";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { toast } from "react-hot-toast";
import {
  AddSubjects,
  DeleteSubject,
  fetchCourseSubjects,
  UpdateSubjects,
} from "../../Redux/Slices/CourseSlice";

function SubjectStudy({ embedded = false }) {
  const { courseId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { subjects } = useSelector((state) => state.course);
  const role = useSelector((state) => state?.auth?.role);
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingSubjectId, setEditingSubjectId] = useState(null);
  const [userInput, setUserInput] = useState({ name: "" });

  useEffect(() => {
    if (courseId) dispatch(fetchCourseSubjects(courseId));
  }, [courseId, dispatch]);

  const handleDelete = async (subjectId) => {
    await dispatch(DeleteSubject({ courseId, subjectId }));
    await dispatch(fetchCourseSubjects(courseId));
    toast.success("Subject deleted successfully!");
  };

  const handleEdit = (subject) => {
    setEditMode(true);
    setEditingSubjectId(subject._id);
    setUserInput({ name: subject.name });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setUserInput({ ...userInput, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const subjectData = { name: userInput.name.trim() };
    if (!subjectData.name) return toast.error("Subject name cannot be empty");

    let response;
    if (editMode && editingSubjectId) {
      response = await dispatch(
        UpdateSubjects({ courseId, subjectId: editingSubjectId, data: subjectData })
      );
    } else {
      response = await dispatch(AddSubjects({ courseId, data: subjectData }));
    }

    if (response?.payload) {
      await dispatch(fetchCourseSubjects(courseId));
      setShowModal(false);
      setEditMode(false);
      setEditingSubjectId(null);
      setUserInput({ name: "" });
      toast.success(editMode ? "Subject updated!" : "Subject added!");
      navigate(`/home/courses/view/${courseId}`);
    }
  };

  const containerClassName = embedded
    ? "px-0 py-2"
    : "bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen py-10 px-5 md:px-10";

  return (
    <div className={containerClassName}>
      {!embedded && (
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 dark:text-slate-100 mb-12"
        >
          Subjects
        </motion.h1>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {subjects?.map((subject, index) => (
          <motion.div
            key={subject._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
          >
            <div className="relative group subject-card bg-gray-800/80 dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-slate-700 overflow-hidden">
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-600/20 dark:from-indigo-500/10 dark:to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Admin Actions */}
              {isLoggedIn && role === "Admin" && (
                <div className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button
                    onClick={() => handleDelete(subject._id)}
                    className="subject-action-btn subject-delete-btn bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/70 p-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <MdDelete className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(subject)}
                    className="subject-action-btn subject-edit-btn bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/70 p-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Subject Link */}
              <Link to={`/home/courses/view/${courseId}/${subject._id}`} className="block p-6">
                {/* Icon Container */}
                <div className="subject-icon-container bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-600 dark:to-purple-700 text-white p-4 rounded-xl shadow-lg flex items-center justify-center mb-4 group-hover:scale-105 group-hover:shadow-xl transition-all duration-300">
                  <Folder size={32} className="subject-icon" />
                </div>

                {/* Subject Name */}
                <h2 className="subject-name text-lg font-semibold text-white dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 mb-2">
                  {subject.name}
                </h2>

                {/* Subject Stats */}
                <div className="subject-stats flex items-center justify-between text-sm text-white dark:text-white">
                  <span className="subject-lectures-count">
                    {subject.lectures?.length || 0} lectures
                  </span>
                  <div className="subject-divider w-8 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-60"></div>
                </div>
              </Link>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-purple-600/5 dark:from-indigo-500/10 dark:to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </motion.div>
        ))}

        {/* Add Subject Card */}
        {isLoggedIn && role === "Admin" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: subjects?.length * 0.05, duration: 0.4 }}
          >
            <div
              onClick={() => {
                setEditMode(false);
                setShowModal(true);
                setUserInput({ name: "" });
              }}
              className="group relative add-subject-card bg-gray-800/80 dark:from-slate-700/50 dark:to-slate-800/50 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-2 border-dashed border-gray-300 dark:border-slate-600 cursor-pointer overflow-hidden"
            >
              <div className="p-6 flex flex-col items-center justify-center text-center min-h-[200px]">
                {/* Add Icon */}
                <div className="add-subject-icon w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-600 dark:to-purple-700 text-white text-3xl shadow-lg mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                  +
                </div>
                
                {/* Add Text */}
                <h3 className="add-subject-text text-lg font-semibold text-gray-100 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                  Add Subject
                </h3>
                
                {/* Divider */}
                <div className="add-subject-divider w-12 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-60 mt-3"></div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-purple-600/10 dark:from-indigo-500/20 dark:to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </motion.div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 w-96 mx-2 md:mx-0 border border-transparent dark:border-slate-700"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">
              {editMode ? "Update Subject" : "Add New Subject"}
            </h2>
            <input
              type="text"
              name="name"
              value={userInput.name}
              onChange={handleChange}
              placeholder="Enter subject name"
              className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 px-4 py-2 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
            />
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-2 rounded-xl bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                {editMode ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default SubjectStudy;
