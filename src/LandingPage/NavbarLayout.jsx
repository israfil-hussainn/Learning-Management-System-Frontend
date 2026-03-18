import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Aboutus from "../Pages/Aboutus";
import Footer from "../Components/Footer";
import ThemeToggle from "../Components/ThemeToggle";

function NavbarLayout() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-slate-100 select-none">
      {/* 🌈 Soft Gradient Blobs */}
      <div className="absolute top-[-6rem] left-[-5rem] w-[22rem] h-[22rem] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-8rem] right-[-6rem] w-[28rem] h-[28rem] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute top-[40%] left-[30%] w-[15rem] h-[15rem] bg-purple-600/10 blur-[100px] rounded-full animate-pulse"></div>

      {/* 🐭 Mouse Glow Trail */}
      <div
        style={{
          position: "fixed",
          top: position.y,
          left: position.x,
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          transition: "top 0.5s, left 0.5s",
          zIndex: 9999,
        }}
        className="absolute w-20 h-20 rounded-full bg-slate-600/30 blur-[45px] mix-blend-lighten"
      ></div>

      {/* 🌐 Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-2 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 md:py-5 bg-white/5 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        {/* Logo */}
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide text-slate-100 dark:text-slate-100 drop-shadow-sm hover:scale-105 transition-transform duration-300 mx-1 sm:mx-2 md:mx-10">
          <Link to="/">ZeroByte</Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <ThemeToggle />
          
          {/* Buttons */}
          <div className="flex space-x-1 sm:space-x-2 md:space-x-3">
            <Link to="/contact-us">
              <button className="px-2 sm:px-3 md:px-5 py-1 sm:py-1.5 md:py-2 rounded-lg border border-slate-300 bg-gradient-to-r from-slate-50 to-white text-slate-700 font-medium shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-xs sm:text-sm md:text-base">
                Contact Us
              </button>
            </Link>
            <Link to="/login">
              <button className="px-2 sm:px-3 md:px-5 py-1 sm:py-1.5 md:py-2 rounded-lg border border-slate-300 bg-gradient-to-r from-slate-50 to-white text-slate-700 font-medium shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-xs sm:text-sm md:text-base">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-2 sm:px-3 md:px-5 py-1 sm:py-1.5 md:py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 text-xs sm:text-sm md:text-base">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* 🧠 Hero Section */}
      <main className="relative flex flex-col items-center justify-center text-center mt-12 sm:mt-16 md:mt-20 lg:mt-24 px-2 sm:px-4 md:px-6">
        {/* Badge */}
        <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 border border-slate-300 bg-orange-200 rounded-full text-xs sm:text-sm md:text-base font-semibold tracking-wide backdrop-blur-md text-slate-700 hover:scale-105 transition-transform duration-200">
          Trusted by 5M+ Learners
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-slate-500 rounded-full animate-pulse hover:scale-125 transition-transform duration-200"></span>
        </div>

        {/* Headline */}
        <h1 className="mt-4 sm:mt-6 md:mt-8 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-lg">
          <span className="underline decoration-blue-400">Consistency</span> and{" "}
          <span className="underline decoration-blue-400">Community</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-3 sm:mt-4 md:mt-5 text-lg sm:text-xl md:text-2xl text-slate-600/80 max-w-2xl sm:max-w-3xl font-semibold">
          Experience future of learning with collaboration, growth, and fun.
        </p>

        {/* Description */}
        <p className="mt-2 sm:mt-3 md:mt-4 max-w-xl sm:max-w-2xl md:max-w-3xl text-slate-300 leading-relaxed text-xs sm:text-sm md:text-base">
          We provide a one-of-a-kind ecosystem designed for learning through
          experience — mentorship, peer learning, real-world projects, and
          interactive sessions that empower your career.
        </p>

        {/* Features */}
        <div className="mt-6 sm:mt-8 md:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
          {[
            ["fa-certificate", "Certificate"],
            ["fa-searchengin", "Doubt Solving"],
            ["fa-laptop-code", "Internship"],
            ["fa-headset", "Support Team"],
            ["fa-chalkboard-user", "Extra Classes"],
          ].map(([icon, text], i) => (
            <div
              key={i}
              className="flex items-center gap-1 sm:gap-2 md:gap-3 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-3 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-lg shadow-md text-xs sm:text-sm md:text-base transition-all hover:-translate-y-2 hover:shadow-lg duration-300"
            >
              <i className={`fa-solid ${icon} text-blue-600 text-sm sm:text-base md:text-lg lg:text-xl`}></i>
              <span className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm md:text-base">{text}</span>
            </div>
          ))}
        </div>
      </main>
      
      <Aboutus/>
      <Footer/>
    </div>
  );
}

export default NavbarLayout;
