import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createCourse, GetTeacherDetails } from "../../Redux/Slices/CourseSlice";
import { motion } from "framer-motion";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout"
import {  ArrowLeft } from "lucide-react"; 
import {
  Upload,
  Image as ImageIcon,
  Calendar,
  Clock,
  BookOpen,
} from "lucide-react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import toast from "react-hot-toast";

function CourseCreate() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { newCourse, TeacherData } = useSelector((state) => state.course);

  const [userInput, setUserInput] = useState({
    courseName: "",
    coursePrice: "",
    courseValidity: "",
    courseType: "",
    startDate: "",
    endDate: "",
    instructorIds: [],
    description: "",
    learningOutcomes: "",
    courseIncludes: "",
    avatar: null,
    previewImage: "",
  });

  const [teacherQuery, setTeacherQuery] = useState("");

  useEffect(() => {
    dispatch(GetTeacherDetails());
  }, [dispatch]);

  const toggleInstructor = (id) => {
    setUserInput((prev) => {
      const exists = prev.instructorIds.includes(id);
      return {
        ...prev,
        instructorIds: exists
          ? prev.instructorIds.filter((t) => t !== id)
          : [...prev.instructorIds, id],
      };
    });
  };

  function handleImageUpload(e) {
    e.preventDefault();
    const uploadedImage = e.target.files[0];
    if (uploadedImage) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.addEventListener("load", function () {
        setUserInput({
          ...userInput,
          previewImage: this.result,
          avatar: uploadedImage,
        });
      });
    }
  }

  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserInput({
      ...userInput,
      [name]: value,
    });
  }

 async function onFormSubmit(e) {
  e.preventDefault();
  const {
    courseName,
    courseValidity,
    startDate,
    endDate,
    courseType,
    coursePrice,
    instructorIds,
    description,
    learningOutcomes,
    courseIncludes,
    avatar,
  } = userInput;

  // ✅ Basic validations
  if (!courseName || !courseValidity || !startDate || !endDate) {
    toast.error("All fields are mandatory");
    return;
  }

  if (!description || String(description).trim().length < 20) {
    toast.error("Please add a course description (min 20 characters)");
    return;
  }

  if (courseType === "Premium" && !coursePrice) {
    toast.error("Enter a price for Premium courses");
    return;
  }

  if (!Array.isArray(instructorIds) || instructorIds.length === 0) {
    toast.error("Please select at least one teacher for this course");
    return;
  }

  // ✅ Build FormData from userInput
  let formData = new FormData();
  formData.append("courseName", courseName);
  formData.append("coursePrice", coursePrice);
  formData.append("courseValidity", courseValidity);
  formData.append("courseType", courseType);
  formData.append("startDate", startDate);
  formData.append("endDate", endDate);

  formData.append("description", description);
  formData.append("learningOutcomes", learningOutcomes);
  formData.append("courseIncludes", courseIncludes);

  // Send both JSON and array-style fields for maximum backend compatibility
  formData.append("instructorIds", JSON.stringify(instructorIds));
  instructorIds.forEach((id) => formData.append("instructorIds[]", id));

  if (avatar) formData.append("avatar", avatar);

  // Dispatch Redux action
  const response = await dispatch(createCourse(formData));

  if (response?.payload?.success) {
    setUserInput({
      avatar: null,
      previewImage: "",
      courseName: "",
      coursePrice: "",
      courseValidity: "",
      courseType: "",
      startDate: "",
      endDate: "",
      instructorIds: [],
      description: "",
      learningOutcomes: "",
      courseIncludes: "",
    });
    navigate("/home/courses");
  } else {
    toast.error(response?.payload?.message || "Something went wrong");
  }
}

  const normalizedTeacherQuery = teacherQuery.trim().toLowerCase();
  const filteredTeachers = Array.isArray(TeacherData)
    ? TeacherData.filter((teacher) => {
        if (!normalizedTeacherQuery) return true;
        const name = String(teacher?.name || "").toLowerCase();
        const email = String(teacher?.email || "").toLowerCase();
        const subjects = String(teacher?.teacherSubjects || "").toLowerCase();
        return (
          name.includes(normalizedTeacherQuery) ||
          email.includes(normalizedTeacherQuery) ||
          subjects.includes(normalizedTeacherQuery)
        );
      })
    : [];


  return (
    <AdminHomeLayout>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-slate-950"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-800 p-6 sm:p-8 course-create-card">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center mb-6 sm:mb-8">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center py-2 px-3 sm:px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg sm:rounded-xl transition-colors course-create-button"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="ml-2">Back</span>
              </button>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white flex items-center gap-2 sm:gap-3 text-center course-create-heading">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="text-white" size={18} />
                </div>
                <span className="mt-1 sm:mt-0">Create a New Course</span>
              </h1>
            </div>

            <form onSubmit={onFormSubmit} className="space-y-6">
              {/* Image Upload */}
              <div>
                <label htmlFor="avatar" className="block text-sm font-medium text-slate-300 mb-3 course-create-label">
                  Course Thumbnail
                </label>
                <div className="relative">
                  {userInput.previewImage ? (
                    <img
                      className="w-full h-64 object-cover rounded-2xl border-2 border-slate-700 shadow-lg"
                      src={userInput.previewImage}
                      alt="Course preview"
                    />
                  ) : (
                    <div className="w-full h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-2xl bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer course-create-upload">
                      <Upload className="w-16 h-16 text-slate-500 mb-4" />
                      <span className="text-slate-400 font-medium course-create-upload-text">
                        Upload course thumbnail
                      </span>
                      <span className="text-slate-500 text-sm mt-2 course-create-upload-hint">
                        Recommended: 1280x720px, JPG/PNG
                      </span>
                    </div>
                  )}
                </div>
                <input
                  className="hidden"
                  type="file"
                  id="avatar"
                  accept=".jpg, .jpeg, .png"
                  name="avatar"
                  onChange={handleImageUpload}
                />
              </div>

              {/* Course Name */}
              <div>
                <label htmlFor="courseName" className="block text-sm font-medium text-slate-300 mb-3 course-create-label">
                  Course Name
                </label>
                <input
                  type="text"
                  id="courseName"
                  name="courseName"
                  value={userInput.courseName}
                  onChange={handleUserInput}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all course-create-input"
                  placeholder="Enter course name"
                  required
                />
              </div>

              {/* Assign Teachers */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-slate-300 course-create-label">
                    Assign Teachers
                  </label>
                  <span className="text-sm text-slate-400">
                    Selected: {userInput.instructorIds.length}
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <BookOpen className="text-slate-500" size={20} />
                  </div>
                  <input
                    type="text"
                    value={teacherQuery}
                    onChange={(e) => setTeacherQuery(e.target.value)}
                    placeholder="Search teacher by name / email / subject"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all course-create-input"
                  />
                </div>
                <div className="max-h-64 overflow-auto border-2 border-slate-700 rounded-xl p-4 bg-slate-800/50">
                  {filteredTeachers.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {filteredTeachers.map((teacher) => {
                        const isSelected = userInput.instructorIds.includes(
                          teacher?._id
                        );
                        return (
                          <label
                            key={teacher?._id}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                              isSelected
                                ? "border-blue-500 bg-blue-600/20 ring-2 ring-blue-500/30"
                                : "border-slate-600 bg-slate-800 hover:border-slate-500"
                            }`}
                          >
                            <input
                              type="checkbox"
                              className="h-5 w-5 accent-blue-600"
                              checked={isSelected}
                              onChange={() => toggleInstructor(teacher?._id)}
                            />
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700 flex items-center justify-center">
                              {teacher?.avatar?.secure_url ? (
                                <img
                                  src={teacher?.avatar?.secure_url}
                                  alt={teacher?.name || "Teacher"}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="font-bold text-slate-300 text-lg">
                                  {(teacher?.name || "T")[0]}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-semibold text-white truncate">
                                {teacher?.name || "Unknown"}
                              </span>
                              <span className="text-slate-400 text-xs truncate">
                                {teacher?.teacherSubjects ||
                                  teacher?.email ||
                                  "Teacher"}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-slate-400 text-sm">
                      No teachers found. Create teachers first, then assign here.
                    </p>
                  )}
                </div>
              </div>

              {/* Course Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-3">
                  Course Description
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <BookOpen className="text-slate-500" size={20} />
                  </div>
                  <textarea
                    name="description"
                    id="description"
                    placeholder="Write full course details: what will happen, who this course is for, what you'll get, schedule, etc."
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all min-h-[120px]"
                    value={userInput.description}
                    onChange={handleUserInput}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Tip: Add at least 3-4 lines so students understand the course.
                </p>
              </div>

              {/* What You'll Learn */}
              <div>
                <label htmlFor="learningOutcomes" className="block text-sm font-medium text-slate-300 mb-3">
                  What You'll Learn
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <BookOpen className="text-slate-500" size={20} />
                  </div>
                  <textarea
                    name="learningOutcomes"
                    id="learningOutcomes"
                    placeholder={`Example:\n- Schedule meetings professionally\n- Build agenda and minutes\n- Email etiquette and follow-ups`}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all min-h-[100px]"
                    value={userInput.learningOutcomes}
                    onChange={handleUserInput}
                  />
                </div>
              </div>

              {/* This Course Includes */}
              <div>
                <label htmlFor="courseIncludes" className="block text-sm font-medium text-slate-300 mb-3">
                  This Course Includes
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <BookOpen className="text-slate-500" size={20} />
                  </div>
                  <textarea
                    name="courseIncludes"
                    id="courseIncludes"
                    placeholder={`Example:\n- Live classes\n- Notes (PDF)\n- DPP / Assignments\n- Support group`}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all min-h-[90px]"
                    value={userInput.courseIncludes}
                    onChange={handleUserInput}
                  />
                </div>
              </div>

              {/* Course Price */}
              <div>
                <label htmlFor="coursePrice" className="block text-sm font-medium text-slate-300 mb-3">
                  Course Price
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <FaIndianRupeeSign className="text-slate-500" size={20} />
                  </div>
                  <input
                    type="number"
                    name="coursePrice"
                    id="coursePrice"
                    placeholder="Enter course price"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={userInput.coursePrice}
                    onChange={handleUserInput}
                    disabled={userInput.courseType === "Free"}
                  />
                </div>
              </div>

              {/* Course Validity */}
              <div>
                <label htmlFor="courseValidity" className="block text-sm font-medium text-slate-300 mb-3">
                  Course Validity
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Clock className="text-slate-500" size={20} />
                  </div>
                  <input
                    type="date"
                    name="courseValidity"
                    id="courseValidity"
                    placeholder="e.g. 6 months"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={userInput.courseValidity}
                    onChange={handleUserInput}
                  />
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-slate-300 mb-3">
                  Start Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Calendar className="text-slate-500" size={20} />
                  </div>
                  <input
                    type="date"
                    name="startDate"
                    id="startDate"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={userInput.startDate}
                    onChange={handleUserInput}
                  />
                </div>
              </div>

              {/* End Date */}
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-slate-300 mb-3">
                  End Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Calendar className="text-slate-500" size={20} />
                  </div>
                  <input
                    type="date"
                    name="endDate"
                    id="endDate"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={userInput.endDate}
                    onChange={handleUserInput}
                  />
                </div>
              </div>

              {/* Course Type */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">
                  Course Type
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="courseType"
                      value="Free"
                      checked={userInput.courseType === "Free"}
                      onChange={handleUserInput}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-600/20 rounded-lg flex items-center justify-center">
                        <span className="text-green-400 font-bold">₹</span>
                      </div>
                      <span className="text-white font-medium">Free Course</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="courseType"
                      value="Premium"
                      checked={userInput.courseType === "Premium"}
                      onChange={handleUserInput}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-600/20 rounded-lg flex items-center justify-center">
                        <span className="text-purple-400 font-bold">₹</span>
                      </div>
                      <span className="text-white font-medium">Premium Course</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-100 transition-all duration-200 flex items-center justify-center gap-3"
                >
                  <BookOpen className="w-6 h-6" />
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </AdminHomeLayout>
  );
}

export default CourseCreate;
