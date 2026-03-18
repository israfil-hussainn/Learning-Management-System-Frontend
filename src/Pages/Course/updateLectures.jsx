import { useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { BookOpen, Upload, Image as ImageIcon } from "lucide-react";
import { UpdateLecturesInfo } from "../../Redux/Slices/CourseSlice";
import { ArrowLeft } from "lucide-react";

function AddLectres() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { courseId, subjectId,lectureId } = useParams();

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
      UpdateLecturesInfo({ courseId, subjectId,lectureId, data: formData })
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
        className="min-h-screen bg-slate-950"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-800 p-6 sm:p-8 update-lecture-card">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center mb-6 sm:mb-8">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center py-2 px-3 sm:px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg sm:rounded-xl transition-colors update-lecture-back-btn"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="ml-2">Back</span>
              </button>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white flex items-center gap-2 sm:gap-3 text-center update-lecture-heading">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="text-white" size={18} />
                </div>
                <span className="mt-1 sm:mt-0">Update Lectures and Material</span>
              </h1>
            </div>

            <form onSubmit={onFormSubmit} className="space-y-6 update-lecture-form">
            {/* Lecture Upload */}
            <div>
              <label htmlFor="lecture" className="block text-sm font-medium text-slate-300 mb-3 update-lecture-label">
                Lecture Video
              </label>
              <label htmlFor="lecture" className="cursor-pointer block">
                {userInput.previewLecture ? (
                  <video
                    className="w-full h-48 object-cover rounded-xl shadow border update-lecture-video"
                    src={userInput.previewLecture}
                    controls
                  />
                ) : (
                  <div className="w-full h-48 flex flex-col items-center justify-center border-2 border-dashed rounded-xl bg-slate-800 hover:bg-slate-700 transition update-lecture-upload">
                    <Upload className="w-10 h-10 text-slate-400 update-lecture-upload-icon" />
                    <span className="mt-2 font-semibold text-slate-500 update-lecture-upload-text">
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
                accept="video/mp4"
                name="lecture"
                onChange={handleVideoUpload}
              />
            </div>

            {/* Lecture Title */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-slate-400 update-lecture-icon" />
                <label htmlFor="title" className="text-sm font-medium text-slate-300 update-lecture-label">
                  Lecture Title
                </label>
              </div>
              <input
                type="text"
                name="title"
                id="title"
                value={userInput.title}
                onChange={handleUserInput}
                placeholder="Enter lecture title"
                className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition update-lecture-input"
                required
              />
            </div>

            {/* Lecture ClassNote */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-slate-400 update-lecture-icon" />
                <label htmlFor="classNote" className="text-sm font-medium text-slate-300 update-lecture-label">
                  Class Note{" "}
                  <span className="text-sm font-light text-red-400">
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
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500 file:bg-amber-200 file:rounded-md file:p-1 file:text-black file:font-semibold file:cursor-pointer file:opacity-90 update-lecture-file"
              />
            </div>

            {/* Lecture Homeword */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} className="text-slate-400 update-lecture-icon" />
                <label htmlFor="homeWork" className="text-sm font-medium text-slate-300 update-lecture-label">
                  Home Work{" "}
                  <span className="text-sm font-light text-red-400">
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
                className="w-full px-3 py-2 border rounded-lg bg-transparent focus:ring-2 focus:ring-indigo-500 file:bg-amber-200 file:rounded-md file:p-1 file:text-black file:font-semibold file:cursor-pointer file:opacity-90 update-lecture-file"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 text-lg font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition update-lecture-submit-btn"
            >
              Update Lecture's Material
            </button>
          </form>
        </div>
      </div>
      </motion.div>
    </HomeLayout>
  );
}

export default AddLectres;
