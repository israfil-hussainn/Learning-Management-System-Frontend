import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";
import HomeLayout from "../../Layouts/HomeLayout";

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
    return (
      <HomeLayout>
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 p-8">
            <p className="text-center text-slate-400 text-lg view-lecture-empty">Lecture not found...</p>
          </div>
        </div>
      </HomeLayout>
    );
  }

  return (
    <HomeLayout>
      <div className="min-h-screen bg-slate-950 view-lecture-main">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-800 p-6 sm:p-8 view-lecture-card">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center mb-6 sm:mb-8">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center py-2 px-3 sm:px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg sm:rounded-xl transition-colors view-lecture-back-btn"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="ml-2">Back</span>
              </button>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white flex items-center gap-2 sm:gap-3 text-center view-lecture-title">
                
                <span className="mt-1 sm:mt-0">View Lecture</span>
              </h1>
            </div>

            {/* Video Player Section */}
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <video
                  src={lecture.video.secure_url}
                  controls
                  className="w-full h-[220px] md:h-[450px] rounded-lg view-lecture-video"
                />
              </div>
              
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {lecture.title}
                </h2>
                <div className="text-slate-300 space-y-2">
                  <p className="flex items-center gap-2">
                    <span className="text-blue-400">▶</span>
                    Video Lecture
                  </p>
                  <p className="text-sm text-slate-400">
                    Course ID: {courseId} | Lecture ID: {lectureId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}

export default ViewLecture;
