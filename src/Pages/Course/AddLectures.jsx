import { useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { BookOpen, Upload, Image as ImageIcon } from "lucide-react";
import { AddLecturesInfo } from "../../Redux/Slices/CourseSlice";
import { ArrowLeft } from "lucide-react";

function AddLectres() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { courseId, subjectId } = useParams();

  const [userInput, setUserInput] = useState({
    lecture: null,
    previewLecture: "",
    title: "",
    classNote: "",
    homeWork: "",
  });

  // Image Upload Handler
  function handleVideoUpload(e) {
    const uploadedVideo = e.target.files[0];
    if (uploadedVideo) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedVideo);
      fileReader.addEventListener("load", (e) => {
        setUserInput((prev) => ({
          ...prev,
          previewLecture: e.target.result,
          lecture: uploadedVideo,
        }));
      });
    }
  }

  // Generic Input Handler
  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Submit Handler
  async function onFormSubmit(e) {
    e.preventDefault();

    // ✅ FormData banana
    let formData = new FormData();
    formData.append("title", userInput.title);
    if (userInput.lecture) {
      formData.append("lecture", userInput.lecture);
    }
    if (userInput.classNote) {
      formData.append("classNote", userInput.classNote);
    }
    if (userInput.homeWork) {
      formData.append("homeWork", userInput.homeWork);
    }

    // ✅ dispatch me FormData bhejna
    const response = await dispatch(
      AddLecturesInfo({ courseId, subjectId, data: formData })
    );

    if (response?.payload) {
      navigate(`/home/courses/view/${courseId}/${subjectId}`);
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
              Add Lectures and Material.
            </h1>
          </div>

          <form onSubmit={onFormSubmit} className="flex flex-col gap-6">
            {/* Lecture Upload */}
            <div>
              <label htmlFor="lecture" className="cursor-pointer block">
                {userInput.previewLecture ? (
                  <video
                    className="w-full h-48 object-cover rounded-xl shadow border"
                    src={userInput.previewLecture}
                    controls
                  />
                ) : (
                  <div className="w-full h-48 flex flex-col items-center justify-center border-2 border-dashed rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition">
                    <Upload className="w-10 h-10 text-gray-400" />
                    <span className="mt-2 font-semibold text-gray-500">
                      Upload Course Video
                    </span>
                  </div>
                )}
              </label>

              {/* Ye input video select karne ke liye hai */}
              <input
                className="hidden"
                type="file"
                id="lecture"
                accept="video/*"
                name="lecture"
                onChange={handleVideoUpload}
              />
            </div>

            {/* Lecture Title */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-gray-500" />
                <label htmlFor="title" className="font-medium">
                  Lecture Title
                </label>
              </div>
              <input
                type="text"
                name="title"
                id="title"
                value={userInput.title}
                onChange={handleUserInput}
                placeholder="Enter lecture Title"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Lecture ClassNote */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-gray-500" />
                <label htmlFor="classNote" className="font-medium">
                  Class Note{" "}
                  <span className="text-sm font-light text-red-700">
                    (Not Mandatory)
                  </span>
                </label>
              </div>
              <input
                type="file"
                name="classNote"
                id="classNote"
                placeholder="Select ClassNote"
                onChange={(e) => setUserInput(prev => ({ ...prev, classNote: e.target.files[0] }))}
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500 file:bg-amber-200 file:rounded-md file:p-1 file:text-black file:font-semibold file:cursor-pointer file:opacity-90"
              />
            </div>

            {/* Lecture Homeword */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-gray-500" />
                <label htmlFor="homeWork" className="font-medium">
                  Home Work{" "}
                  <span className="text-sm font-light text-red-700">
                    (Not Mandatory)
                  </span>
                </label>
              </div>
              <input
                type="file"
                name="homeWork"
                id="homeWork"
                 onChange={(e) => setUserInput(prev => ({ ...prev, homeWork: e.target.files[0] }))}
                placeholder="Select ClassNote"
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500 file:bg-amber-200 file:rounded-md file:p-1 file:text-black file:font-semibold file:cursor-pointer file:opacity-90"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 text-lg font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Add Lecture's Material
            </button>
          </form>
        </div>
      </motion.div>
    </HomeLayout>
  );
}

export default AddLectres;
