import HomeLayout from "../../Layouts/HomeLayout";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon, Calendar, BookOpen } from "lucide-react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import toast from "react-hot-toast";
import {
  GetTeacherDetails,
  getCourseById,
  updateCourse,
} from "../../Redux/Slices/CourseSlice";

function toDateInputValue(value) {
  if (!value) return "";
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

function UpdateCourse() {
  const { courseId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { TeacherData, singleCourse } = useSelector((state) => state.course);

  const [didInit, setDidInit] = useState(false);
  const [teacherQuery, setTeacherQuery] = useState("");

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

  useEffect(() => {
    dispatch(GetTeacherDetails());
    if (courseId) {
      dispatch(getCourseById(courseId));
    }
  }, [dispatch, courseId]);

  useEffect(() => {
    if (!singleCourse || didInit) return;

    setUserInput({
      courseName: singleCourse?.courseName || "",
      coursePrice:
        singleCourse?.coursePrice !== undefined && singleCourse?.coursePrice !== null
          ? String(singleCourse.coursePrice)
          : "",
      courseValidity: toDateInputValue(singleCourse?.courseValidity),
      courseType: singleCourse?.courseType || "",
      startDate: toDateInputValue(singleCourse?.startDate),
      endDate: toDateInputValue(singleCourse?.endDate),
      instructorIds: Array.isArray(singleCourse?.instructors)
        ? singleCourse.instructors.map((t) => t?._id).filter(Boolean)
        : [],
      description: singleCourse?.description || "",
      learningOutcomes: Array.isArray(singleCourse?.learningOutcomes)
        ? singleCourse.learningOutcomes.join("\n")
        : "",
      courseIncludes: Array.isArray(singleCourse?.courseIncludes)
        ? singleCourse.courseIncludes.join("\n")
        : "",
      avatar: null,
      previewImage: singleCourse?.avatar?.secure_url || "",
    });

    setDidInit(true);
  }, [singleCourse, didInit]);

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

  function handleImageUpload(e) {
    e.preventDefault();
    const uploadedImage = e.target.files[0];
    if (uploadedImage) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.addEventListener("load", function () {
        setUserInput((prev) => ({
          ...prev,
          previewImage: this.result,
          avatar: uploadedImage,
        }));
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
      coursePrice,
      courseValidity,
      startDate,
      endDate,
      courseType,
      avatar,
      instructorIds,
      description,
      learningOutcomes,
      courseIncludes,
    } = userInput;

    if (!courseName || !courseValidity || !startDate || !endDate) {
      toast.error("All fields are mandatory");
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

    const formData = new FormData();
    formData.append("courseName", courseName);
    formData.append("coursePrice", coursePrice);
    formData.append("courseValidity", courseValidity);
    formData.append("startDate", startDate);
    formData.append("endDate", endDate);
    formData.append("courseType", courseType);

    formData.append("description", description);
    formData.append("learningOutcomes", learningOutcomes);
    formData.append("courseIncludes", courseIncludes);

    // Send both JSON and array-style fields for maximum backend compatibility
    formData.append("instructorIds", JSON.stringify(instructorIds));
    instructorIds.forEach((id) => formData.append("instructorIds[]", id));

    if (avatar) formData.append("avatar", avatar);

    const response = await dispatch(updateCourse({ courseId, data: formData }));

    if (response?.meta?.requestStatus === "fulfilled") {
      navigate("/home/study");
    } else {
      toast.error(response?.payload?.message || "Failed to update course");
    }
  }

  return (
    <HomeLayout>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen flex justify-center py-10 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-100"
      >
        <div className="w-[700px] bg-white dark:bg-slate-900 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-slate-700">
          <h1 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-900 dark:text-slate-100">
            <BookOpen className="text-indigo-600" /> <span>Update a Course</span>
          </h1>

          <form onSubmit={onFormSubmit} className="flex flex-col gap-6">
            {/* Image Upload */}
            <div>
              <label htmlFor="avatar" className="cursor-pointer block">
                {userInput.previewImage ? (
                  <img
                    className="w-full h-48 object-cover rounded-xl shadow border border-gray-200 dark:border-slate-700"
                    src={userInput.previewImage}
                    alt="Preview"
                  />
                ) : (
                  <div className="w-full h-48 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition">
                    <Upload className="w-10 h-10 text-gray-400 dark:text-slate-400" />
                    <span className="mt-2 font-semibold text-gray-500 dark:text-slate-300">
                      Upload course thumbnail
                    </span>
                  </div>
                )}
              </label>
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
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-gray-500 dark:text-slate-400" />
                <label htmlFor="courseName" className="font-medium text-gray-800 dark:text-slate-200">
                  Course Name
                </label>
              </div>
              <input
                type="text"
                name="courseName"
                id="courseName"
                placeholder="Enter course name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
                value={userInput.courseName}
                onChange={handleUserInput}
              />
            </div>

            {/* Assign Teachers (Admin) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-gray-800 dark:text-slate-200">
                <label className="font-medium">Assign Teachers</label>
                <span className="text-sm text-gray-500 dark:text-slate-400">
                  Selected: {userInput.instructorIds.length}
                </span>
              </div>

              <input
                type="text"
                value={teacherQuery}
                onChange={(e) => setTeacherQuery(e.target.value)}
                placeholder="Search teacher by name / email / subject"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
              />

              <div className="max-h-64 overflow-auto border border-gray-200 dark:border-slate-700 rounded-xl p-3 bg-gray-50 dark:bg-slate-800">
                {filteredTeachers.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredTeachers.map((teacher) => {
                      const isSelected = userInput.instructorIds.includes(
                        teacher?._id
                      );

                      return (
                        <label
                          key={teacher?._id}
                          className={`flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer transition ${
                            isSelected
                              ? "border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-500/30"
                              : "border-gray-200 hover:border-indigo-300 dark:hover:border-indigo-400"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="h-4 w-4 accent-indigo-600"
                            checked={isSelected}
                            onChange={() => toggleInstructor(teacher?._id)}
                          />

                          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                            {teacher?.avatar?.secure_url ? (
                              <img
                                src={teacher?.avatar?.secure_url}
                                alt={teacher?.name || "Teacher"}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="font-bold text-gray-700 dark:text-slate-200">
                                {(teacher?.name || "T")[0]}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-col min-w-0">
                            <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                              {teacher?.name || "Unknown"}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-slate-400 truncate">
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
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    No teachers found. Create teachers first, then assign here.
                  </p>
                )}
              </div>
            </div>

            {/* Course Description */}
            <div className="flex flex-col gap-1">
              <label htmlFor="description" className="font-medium">
                Course Description
              </label>
              <textarea
                name="description"
                id="description"
                placeholder="Write full course details: what will happen, who this course is for, what you'll get, schedule, etc."
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30 min-h-[120px]"
                value={userInput.description}
                onChange={handleUserInput}
              />
            </div>

            {/* What You'll Learn (one per line) */}
            <div className="flex flex-col gap-1">
              <label htmlFor="learningOutcomes" className="font-medium">
                What You&apos;ll Learn (one per line)
              </label>
              <textarea
                name="learningOutcomes"
                id="learningOutcomes"
                placeholder={`Example:\n- Schedule meetings professionally\n- Build agenda and minutes\n- Email etiquette and follow-ups`}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30 min-h-[100px]"
                value={userInput.learningOutcomes}
                onChange={handleUserInput}
              />
            </div>

            {/* This Course Includes (one per line) */}
            <div className="flex flex-col gap-1">
              <label htmlFor="courseIncludes" className="font-medium">
                This Course Includes (one per line)
              </label>
              <textarea
                name="courseIncludes"
                id="courseIncludes"
                placeholder={`Example:\n- Live classes\n- Notes (PDF)\n- DPP / Assignments\n- Support group`}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30 min-h-[90px]"
                value={userInput.courseIncludes}
                onChange={handleUserInput}
              />
            </div>

            {/* Course Price */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <FaIndianRupeeSign size={18} className="text-gray-500 dark:text-slate-400" />
                <label htmlFor="coursePrice" className="font-medium text-gray-800 dark:text-slate-200">
                  Course Price
                </label>
              </div>
              <input
                type="number"
                name="coursePrice"
                id="coursePrice"
                placeholder="Enter course price"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
                value={userInput.coursePrice}
                onChange={handleUserInput}
                disabled={userInput.courseType === "Free"}
              />
            </div>

            {/* Course Validity */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500 dark:text-slate-400" />
                <label htmlFor="courseValidity" className="font-medium text-gray-800 dark:text-slate-200">
                  Course Validity
                </label>
              </div>
              <input
                type="date"
                name="courseValidity"
                id="courseValidity"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
                value={userInput.courseValidity}
                onChange={handleUserInput}
              />
            </div>

            {/* Start Date */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500 dark:text-slate-400" />
                <label htmlFor="startDate" className="font-medium text-gray-800 dark:text-slate-200">
                  Start Date
                </label>
              </div>
              <input
                type="date"
                name="startDate"
                id="startDate"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
                value={userInput.startDate}
                onChange={handleUserInput}
              />
            </div>

            {/* End Date */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500 dark:text-slate-400" />
                <label htmlFor="endDate" className="font-medium text-gray-800 dark:text-slate-200">
                  End Date
                </label>
              </div>
              <input
                type="date"
                name="endDate"
                id="endDate"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500/30"
                value={userInput.endDate}
                onChange={handleUserInput}
              />
            </div>

            {/* Course Type */}
            <div className="flex gap-6 items-center">
              <h1 className="text-yellow-400 underline decoration-amber-50 underline-offset-4">
                If course Free then Mark
              </h1>
              <label className="flex items-center gap-2 font-medium">
                <input
                  type="radio"
                  name="courseType"
                  value="Free"
                  checked={userInput.courseType === "Free"}
                  onChange={handleUserInput}
                />
                Free
              </label>
              <label className="flex items-center gap-2 font-medium">
                <input
                  type="radio"
                  name="courseType"
                  value="Premium"
                  checked={userInput.courseType === "Premium"}
                  onChange={handleUserInput}
                />
                Premium
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 text-lg font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              🚀 Update Course
            </button>
          </form>
        </div>
      </motion.div>
    </HomeLayout>
  );
}

export default UpdateCourse;
