import HomeLayout from "../Layouts/HomeLayout";
import graduatesImg from "../assets/Images/graduates1.webp";
import { Link } from "react-router-dom";

import { FaHourglassStart } from "react-icons/fa";

function HomePage() {
  return (
    <HomeLayout>
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden select-none">
        
        {/* Background Glow Effects */}
        <div className="absolute top-20 left-10 w-56 h-56 bg-yellow-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-[25rem] h-72 bg-green-500/20 blur-3xl rounded-full"></div>

        {/* Main Content Wrapper */}
        <div className="relative z-10 mt-3 ml-5 max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-12 lg:px-20">
          
          {/* Text Section */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 md:max-w-xl">
            <span className="px-3 py-2 rounded-full bg-yellow-500/10 text-yellow-400 font-medium text-sm  text-centertracking-wide border border-yellow-500/20">
              🎓 Learn Anytime, Anywhere
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-lg">
              Unlock Your <br />
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                Learning Potential
              </span>
            </h1>

            <p className="text-base md:text-lg text-green-200 max-w-xl leading-relaxed">
              Explore a <span className="text-yellow-400 font-semibold">world-class library</span> of online courses. 
              Learn new skills, boost your career, and achieve success — all at 
              <span className="text-yellow-400"> affordable prices</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
              <Link to="/home/study" >
              <button className="flex justify-center items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg text-base font-semibold text-black shadow-lg hover:scale-105 transition-transform">
                Get Started <FaHourglassStart />
              </button></Link>
              <Link to="/home/courses">
              <button className="px-6 py-3 border border-yellow-500/50 text-yellow-400 rounded-lg text-base font-medium hover:bg-yellow-500/10 transition-colors">
                Browse Courses
              </button>
              </Link>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative flex items-center justify-center md:justify-end w-full md:w-auto">
            <div className="absolute inset-0 bg-yellow-500/10 blur-3xl rounded-full"></div>
            <img
              src={graduatesImg}
              alt="Online Learning Illustration"
              className="relative z-10 w-56 md:w-72 lg:w-80 scale-110 drop-shadow-xl rounded-xl select-none"
            />
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}

export default HomePage;
