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
        <div className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden">
          {/* Background Glow Effects */}
          <div className="absolute top-20 left-10 w-56 h-56 bg-blue-600/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-[25rem] h-72 bg-purple-600/10 blur-3xl rounded-full"></div>

          {/* Main Content Wrapper */}
          <div className="relative z-10 mt-3 ml-0 sm:ml-5 max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 px-4 sm:px-6 md:px-12 lg:px-20">
            {/* Text Section */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 sm:space-y-6 max-w-xl">
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-600/20 text-blue-400 font-medium text-xs sm:text-sm tracking-wide border border-blue-500/30">
                📘 About ZeroByte
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-sm">
                Education is a <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Movement from Darkness to Light
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
                We believe knowledge, curiosity, and mentorship transform lives
                — opening doors, building communities, and sparking innovation.
                Our mission is to design meaningful learning experiences that
                are inclusive, practical, and inspiring.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-3 sm:pt-4">
                <Link to="/home/courses">
                  <button className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold text-white shadow-lg hover:scale-105 transition-transform">
                    Get Involved
                  </button>
                </Link>
                <Link to="/contact-us">
                  <button className="px-4 sm:px-6 py-2 sm:py-3 border border-blue-500 text-blue-400 rounded-lg sm:rounded-xl text-sm sm:text-base font-medium hover:bg-blue-600/20 transition-colors">
                    Contact Us
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Side - Cards */}
            <div className="relative flex flex-col gap-6 sm:gap-8 items-center lg:items-end">
              {/* Exam Pad Card */}
              <div className="w-full max-w-md rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-slate-800/50 backdrop-blur-md border border-slate-700 shadow-lg hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <img
                    src={examPad}
                    alt="Exam Pad"
                    className="w-24 sm:w-32 drop-shadow-md"
                  />

                  <div className="relative w-20 sm:w-28 h-20 sm:h-28 flex items-center justify-center">
                    <h1 className="text-lg sm:text-xl font-bold text-white">
                      ZeroByte
                    </h1>
                    <span className="absolute -bottom-2 -right-[-2] text-xs px-2 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-green-500 to-purple-500 text-white font-semibold rounded-full shadow">
                      25+ Courses
                    </span>
                  </div>
                </div>
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-300">
                  Tools, concepts, and credentials — thoughtfully combined to
                  help you learn and launch.
                </p>
              </div>

              {/* Rocket Card */}
              <div className="w-full max-w-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-md border border-slate-700 shadow-lg">
                <img
                  src={rocket}
                  alt="Rocket"
                  className="w-20 sm:w-28 mx-auto drop-shadow-lg animate-bounce-slow"
                />
                <div className="mt-3 sm:mt-4 text-center lg:text-left">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    Ambition Takes Off
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Solid foundations plus right push sends learning to new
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
        <div className="relative min-h-screen flex flex-col justify-center items-center bg-slate-950 overflow-hidden px-6 py-12">
          {/* Background Glow */}
          <div className="absolute top-20 left-40 w-96 h-96 bg-purple-600/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-32 right-20 w-[50rem] h-80 bg-blue-600/10 blur-3xl rounded-full"></div>

          <h2 className="text-5xl font-extrabold text-blue-400 mb-12 text-center drop-shadow-sm">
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
                className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-lg"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-20 h-20 object-contain mb-4 drop-shadow-md"
                />
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-sm">
                  Empowering learners to achieve their dream career.
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 max-w-3xl text-center text-slate-300 text-lg leading-relaxed">
            <strong className="text-white">Mission:</strong> Provide accessible, inclusive, and
            practical education to empower learners worldwide. <br />
            <strong className="text-white">Vision:</strong> Build a future where every learner has
            tools, mentorship, and opportunities to succeed in any profession.
          </p>

          {/* Achievements */}
          <h2 className="text-4xl font-bold text-purple-400 mt-16 mb-8 text-center drop-shadow-sm">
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
                className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-lg"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-24 h-24 object-contain mb-4 drop-shadow-md"
                />
                <h3 className="text-lg font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-blue-400 text-2xl font-bold">
                  {item.stats}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CAROUSEL SECTION === */}
      <section>
        <div className="relative min-h-screen flex flex-col justify-center items-center bg-slate-950 overflow-hidden px-6 py-12">
          {/* Glow */}
          <div className="absolute top-24 left-10 w-60 h-60 bg-purple-600/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-[28rem] h-80 bg-blue-600/10 blur-3xl rounded-full"></div>

          <div>
            <Carousel />
          </div>
        </div>
      </section>
    </>
  );
}

export default Aboutus;
