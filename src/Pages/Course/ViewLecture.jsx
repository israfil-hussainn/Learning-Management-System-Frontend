import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";

function ViewLecture() {
  const { courseId, lectureId } = useParams();
  const navigate = useNavigate();

  // Redux me se lectures nikal lo
  const { lecturesInfo } = useSelector((state) => state.course);

  // Correct lecture dhoondo
  const lecture = lecturesInfo
    ?.flatMap((s) => s.lectures) // sab subjects ke lectures ek list me
    ?.find((lec) => lec._id === lectureId);

  if (!lecture) {
    return <p className="text-center mt-10">Lecture not found...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* Video Player */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <video
          src={lecture.video.secure_url}
          controls
          className="w-full h-[220px] md:h-[450px] rounded-lg"
        />
        <h1 className="mt-4 text-xl md:text-2xl font-bold text-gray-800">
          {lecture.title}
        </h1>
      </div>
    </div>
  );
}

export default ViewLecture;
