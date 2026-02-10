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

function SubjectStudy() {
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

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen py-10 px-5 md:px-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
      >
        Subjects
      </motion.h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {subjects?.map((subject, index) => (
          <motion.div
            key={subject._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
          >
            <div className="relative group bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              {isLoggedIn && role === "Admin" && (
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => handleDelete(subject._id)}
                    className="text-red-500 hover:text-red-700 text-2xl"
                  >
                    <MdDelete />
                  </button>
                  <button
                    onClick={() => handleEdit(subject)}
                    className="text-blue-500 hover:text-blue-700 text-xl"
                  >
                    <FaEdit />
                  </button>
                </div>
              )}

              <Link to={`/home/courses/view/${courseId}/${subject._id}`}>
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 rounded-2xl shadow-lg flex items-center justify-center mb-4 hover:scale-105 transition-transform duration-300">
                  <Folder size={36} />
                </div>
              </Link>

              <h2 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                {subject.name}
              </h2>
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 mt-3 opacity-70"></div>
            </div>
          </motion.div>
        ))}

        {isLoggedIn && role === "Admin" && (
          <div
            onClick={() => {
              setEditMode(false);
              setShowModal(true);
              setUserInput({ name: "" });
            }}
            className="group relative bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-3xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300">
              +
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Add Subject</h3>
            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 mt-3 opacity-70"></div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-2xl p-8 w-96 mx-2 md:mx-0"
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
              className="w-full border border-gray-300 px-4 py-2 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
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
