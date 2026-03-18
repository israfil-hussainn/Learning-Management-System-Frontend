import HomeLayout from "../Layouts/HomeLayout";
import graduatesImg from "../assets/Images/graduates1.webp";
import { Link } from "react-router-dom";

import { FaHourglassStart } from "react-icons/fa";

function HomePage() {
  return (
    <HomeLayout>
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-black overflow-hidden select-none">
        
        {/* Background Glow Effects */}
        <div className="absolute top-10 left-5 w-24 h-24 sm:w-40 sm:h-40 md:w-56 md:h-56 bg-blue-600/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-5 w-32 h-32 sm:w-48 sm:h-48 md:w-80 md:h-80 bg-purple-600/10 blur-3xl rounded-full"></div>

        {/* Main Content Wrapper */}
        <div className="relative z-10 mt-3 ml-0 sm:ml-2 md:ml-5 max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-12 px-3 sm:px-4 md:px-6 lg:px-20">
          
          {/* Text Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-3 sm:space-y-4 md:space-y-6 max-w-xl">
            <span className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-full bg-blue-600/20 text-blue-400 font-medium text-xs sm:text-sm tracking-wide border border-blue-500/30">
              🎓 Learn Anytime, Anywhere
            </span>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-lg">
              Unlock Your <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Learning Potential
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
              Explore a <span className="text-blue-400 font-semibold">world-class library</span> of online courses. 
              Learn new skills, boost your career, and achieve success — all at 
              <span className="text-blue-400"> affordable prices</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 md:gap-4 pt-2 sm:pt-3 md:pt-4">
              <Link to="/home/study" >
                <button className="flex justify-center items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base font-semibold text-white shadow-lg hover:scale-105 transition-transform">
                  <FaHourglassStart className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                  <span className="hidden sm:inline">Get Started</span>
                </button>
              </Link>
              <Link to="/home/courses">
                <button className="px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 border border-blue-500 text-blue-400 rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base font-medium hover:bg-blue-600/20 transition-colors">
                  Browse Courses
                </button>
              </Link>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative flex items-center justify-center w-full lg:w-auto mt-6 lg:mt-0">
            <div className="absolute inset-0 bg-blue-600/10 blur-3xl rounded-full"></div>
            <img
              src={graduatesImg}
              alt="Online Learning Illustration"
              className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-72 lg:h-72 xl:w-80 xl:h-80 scale-110 drop-shadow-xl rounded-2xl select-none"
            />
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}

export default HomePage;
