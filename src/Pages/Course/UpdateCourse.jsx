import HomeLayout from "../../Layouts/HomeLayout";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon, Calendar, BookOpen } from "lucide-react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { updateCourse } from "../../Redux/Slices/CourseSlice";

function UpdateCourse() {
  const { courseId } = useParams(); 
  const dispatch = useDispatch();
  const navigate = useNavigate();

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

  // Image Upload Handler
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

  // Generic Input Handler
  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserInput({
      ...userInput,
      [name]: value,
    });
  }
  // Submit Handler
  async function onFormSubmit(e) {
    e.preventDefault();

    // ✅ FormData banana
    let formData = new FormData();
    formData.append("courseName", userInput.courseName);
    formData.append("coursePrice", userInput.coursePrice);
    formData.append("courseValidity", userInput.courseValidity);
    formData.append("startDate", userInput.startDate);
    formData.append("endDate", userInput.endDate);
    formData.append("courseType", userInput.courseType);
    if (userInput.avatar) {
      formData.append("avatar", userInput.avatar);
    }

    // ✅ dispatch me FormData bhejna
    const response = await dispatch(updateCourse({ courseId, data: formData }));

    if (response?.payload) {
      navigate("/home/study")
    }
  }

  return (
    <HomeLayout>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center py-10"
      >
        <div className="w-[700px] bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
            <BookOpen className="text-indigo-600" /> Update a Course
          </h1>

          <form onSubmit={onFormSubmit} className="flex flex-col gap-6">
            {/* Image Upload */}
            <div>
              <label htmlFor="image_uploads" className="cursor-pointer block">
                {userInput.previewImage ? (
                  <img
                    className="w-full h-48 object-cover rounded-xl shadow border"
                    src={userInput.previewImage}
                    alt="Preview"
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
                id="image_uploads"
                accept=".jpg, .jpeg, .png"
                name="image_uploads"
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
              />
            </div>

            {/* Course Validity */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-500" />
                <label htmlFor="courseValidity" className="font-medium">
                  Course Validity
                </label>
              </div>
              <input
                type="date"
                name="courseValidity"
                id="courseValidity"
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
              <h1 className="text-yellow-400 underline decoration-amber-50 underline-offset-4">If course Free then Mark</h1>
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
