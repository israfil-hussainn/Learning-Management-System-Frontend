import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createCourse } from "../../Redux/Slices/CourseSlice";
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

  const { newCourse } = useSelector((state) => state.course);

  const [userInput, setUserInput] = useState({
    courseName: "",
    coursePrice: "",
    courseValidity: "",
    courseType: "",
    startDate: "",
    endDate: "",
    avatar: null,
    previewImage: "",
  });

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
    avatar,
  } = userInput;

  // ✅ Basic validations
  if (!courseName || !courseValidity || !startDate || !endDate) {
    toast.error("All fields are mandatory");
    return;
  }

  if (courseType === "Premium" && !coursePrice) {
    toast.error("Enter a price for Premium courses");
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
    });
    navigate("/home/courses");
  } else {
    toast.error(response?.payload?.message || "Something went wrong");
  }
}


  return (
    <AdminHomeLayout>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center py-10 bg-gray-900"
      >
        <div className="w-[700px] bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6">
         <div className="flex flex-row md:gap-10 items-center mb-5">
           <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center py-3 px-3 md:py-5 gap-2 h-7 rounded-md bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition text-sm  md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
           <BookOpen className="text-indigo-200 w-[30px] h-[25px] md:w-[40px] md:h-[40px] ml-3" />
 Create a New Course
          </h1>
         </div>

          <form onSubmit={onFormSubmit} className="flex flex-col gap-6">
            {/* Image Upload */}
            <div>
              <label htmlFor="avatar" className="cursor-pointer block">
                {userInput.previewImage ? (
                  <img
                    className="w-full h-48 object-cover rounded-xl shadow border"
                    src={userInput.previewImage}
                  />
                ) : (
                  <div className="w-full h-48 flex flex-col items-center justify-center border-2 border-dashed rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition">
                    <Upload className="w-10 h-10 text-gray-400" />
                    <span className="mt-2 font-semibold text-gray-500">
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
                <ImageIcon size={18} className="text-gray-500" />
                <label htmlFor="courseName" className="font-medium">
                  Course Name
                </label>
              </div>
              <input
                type="text"
                name="courseName"
                id="courseName"
                placeholder="Enter course name"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
                value={userInput.courseName}
                onChange={handleUserInput}
              />
            </div>

            {/* Course Price */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <FaIndianRupeeSign size={18} className="text-gray-500" />
                <label htmlFor="coursePrice" className="font-medium">
                  Course Price
                </label>
              </div>
              <input
                type="number"
                name="coursePrice"
                id="coursePrice"
                placeholder="Enter course price"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
                value={userInput.coursePrice}
                onChange={handleUserInput}
                disabled={userInput.courseType === "Free"} // disable if Free
              />
            </div>

            {/* Course Validity (number of days/months) */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500" />
                <label htmlFor="courseValidity" className="font-medium">
                  Course Validity (e.g. 30 days, 6 months)
                </label>
              </div>
              <input
                type="date"
                name="courseValidity"
                id="courseValidity"
                placeholder="e.g. 6 months"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
                value={userInput.courseValidity}
                onChange={handleUserInput}
              />
            </div>

            {/* Start Date */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500" />
                <label htmlFor="startDate" className="font-medium">
                  Start Date
                </label>
              </div>
              <input
                type="date"
                name="startDate"
                id="startDate"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
                value={userInput.startDate}
                onChange={handleUserInput}
              />
            </div>

            {/* End Date */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500" />
                <label htmlFor="endDate" className="font-medium">
                  End Date
                </label>
              </div>
              <input
                type="date"
                name="endDate"
                id="endDate"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
                value={userInput.endDate}
                onChange={handleUserInput}
              />
            </div>

            {/* Course Type */}
            <div className="flex gap-6 items-center">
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
              🚀 Create Course
            </button>
          </form>
        </div>
      </motion.div>
    </AdminHomeLayout>
  );
}

export default CourseCreate;
