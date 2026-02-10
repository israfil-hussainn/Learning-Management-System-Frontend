import examPad from "../assets/Images/exampad.png";
import rocket from "../assets/Images/rocket.png";
import doctor from "../assets/Images/doctor.png";
import engineer from "../assets/Images/engineer.png";
import ias from "../assets/Images/ias.png";
import scientist from "../assets/Images/scientist.png";
import teacher from "../assets/Images/teacher.png";
import university from "../assets/Images/university.png";
import trophy from "../assets/Images/trophy.png";
import happyLearner from "../assets/Images/happyLearner.png";
import activeStudent from "../assets/Images/activeStudent.png";

import Carousel from "../Components/Carousel";
import { Link } from "react-router-dom";

function Aboutus() {
  return (
    <>
      {/* === ABOUT SECTION === */}
      <section>
        <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
          {/* Background Glow Effects */}
          <div className="absolute top-20 left-10 w-56 h-56 bg-yellow-300/40 blur-3xl rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-[25rem] h-72 bg-pink-300/40 blur-3xl rounded-full"></div>

          {/* Main Content Wrapper */}
          <div className="relative z-10 mt-3 ml-5 max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 px-6 md:px-12 lg:px-20">
            {/* Text Section */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 max-w-xl">
              <span className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm tracking-wide border border-indigo-200">
                📘 About ZeroByte
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight drop-shadow-sm">
                Education is the <br />
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Movement from Darkness to Light
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                We believe knowledge, curiosity, and mentorship transform lives
                — opening doors, building communities, and sparking innovation.
                Our mission is to design meaningful learning experiences that
                are inclusive, practical, and inspiring.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <Link to="/home/courses">
                  <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-base font-semibold text-white shadow-lg hover:scale-105 transition-transform">
                    Get Involved
                  </button>
                </Link>
                <Link to="/contact-us">
                  <button className="px-6 py-3 border border-indigo-300 text-indigo-700 rounded-lg text-base font-medium hover:bg-indigo-50 transition-colors">
                    Contact Us
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Side - Cards */}
            <div className="relative flex flex-col gap-8 items-center lg:items-end">
              {/* Exam Pad Card */}
              <div className="w-full max-w-md rounded-2xl p-6 bg-white/70 backdrop-blur-md border border-gray-200 shadow-md hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between gap-4">
                  <img
                    src={examPad}
                    alt="Exam Pad"
                    className="w-32 drop-shadow-md"
                  />

                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <h1 className="text-xl font-bold text-indigo-600">
                      ZeroByte
                    </h1>
                    <span className="absolute -bottom-2 -right-[-2] text-xs px-3 py-2 bg-gradient-to-r from-green-500 to-purple-500 text-white font-semibold rounded-full shadow">
                      25+ Courses
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-700">
                  Tools, concepts, and credentials — thoughtfully combined to
                  help you learn and launch.
                </p>
              </div>

              {/* Rocket Card */}
              <div className="w-full max-w-sm rounded-2xl p-6 bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 backdrop-blur-md border border-gray-200 shadow-md">
                <img
                  src={rocket}
                  alt="Rocket"
                  className="w-28 mx-auto drop-shadow-lg animate-bounce-slow"
                />
                <div className="mt-4 text-center lg:text-left">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Ambition Takes Off
                  </h3>
                  <p className="text-sm text-gray-700">
                    Solid foundations plus the right push sends learning to new
                    heights 🚀
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === MISSION & VISION SECTION === */}
      <section>
        <div className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 overflow-hidden px-6 py-12">
          {/* Background Glow */}
          <div className="absolute top-20 left-40 w-96 h-96 bg-purple-300/30 blur-3xl rounded-full"></div>
          <div className="absolute bottom-32 right-20 w-[50rem] h-80 bg-yellow-300/30 blur-3xl rounded-full"></div>

          <h2 className="text-5xl font-extrabold text-indigo-700 mb-12 text-center drop-shadow-sm">
            🎯 Mission & Vision
          </h2>

          {/* Mission Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 w-full max-w-6xl">
            {[
              { img: doctor, title: "Doctor" },
              { img: ias, title: "IAS Officer" },
              { img: engineer, title: "Engineer" },
              { img: scientist, title: "Scientist" },
              { img: teacher, title: "Teacher" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 backdrop-blur-md border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-md"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-20 h-20 object-contain mb-4 drop-shadow-md"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  Empowering learners to achieve their dream career.
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 max-w-3xl text-center text-gray-700 text-lg leading-relaxed">
            <strong>Mission:</strong> Provide accessible, inclusive, and
            practical education to empower learners worldwide. <br />
            <strong>Vision:</strong> Build a future where every learner has the
            tools, mentorship, and opportunities to succeed in any profession.
          </p>

          {/* Achievements */}
          <h2 className="text-4xl font-bold text-purple-700 mt-16 mb-8 text-center drop-shadow-sm">
            🏆 Achievements & Stats
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl">
            {[
              { img: trophy, title: "National Awards", stats: "3 Awards" },
              { img: happyLearner, title: "Happy Learners", stats: "10,000+" },
              { img: activeStudent, title: "Active Students", stats: "5,000+" },
              { img: university, title: "Partner Institutions", stats: "15+" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 backdrop-blur-md border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-md"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-24 h-24 object-contain mb-4 drop-shadow-md"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-indigo-600 text-2xl font-bold">
                  {item.stats}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CAROUSEL SECTION === */}
      <section>
        <div className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 overflow-hidden px-6 py-12">
          {/* Glow */}
          <div className="absolute top-24 left-10 w-60 h-60 bg-indigo-300/30 blur-3xl rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-[28rem] h-80 bg-purple-300/30 blur-3xl rounded-full"></div>

          <div>
            <Carousel />
          </div>
        </div>
      </section>
    </>
  );
}

export default Aboutus;
