import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Aboutus from "../Pages/Aboutus";
import Footer from "../Components/Footer";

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
    <>
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50 to-white text-gray-800 select-none">
      {/* 🌈 Soft Gradient Blobs */}
      <div className="absolute top-[-6rem] left-[-5rem] w-[22rem] h-[22rem] bg-sky-300/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-8rem] right-[-6rem] w-[28rem] h-[28rem] bg-indigo-300/20 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute top-[40%] left-[30%] w-[15rem] h-[15rem] bg-pink-300/10 blur-[100px] rounded-full animate-pulse"></div>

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
        className="absolute w-28 h-28 rounded-full bg-sky-400/30 blur-[45px] mix-blend-lighten"
      ></div>

      {/* 🌐 Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-5 bg-white/60 backdrop-blur-xl border-b border-slate-200/70 shadow-sm">
        {/* Logo */}
        <div className="text-4xl font-extrabold tracking-wide text-sky-900 drop-shadow-sm hover:scale-105 transition-transform duration-300 mx-10">
          <Link to="/">ZeroByte</Link>
        </div>

        {/* Buttons */}
        <div className="flex space-x-3">
          <Link to="/contact-us">
            <button className="px-5 py-2 rounded-lg border border-sky-200 bg-gradient-to-r from-sky-50 to-white text-sky-700 font-medium shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              Contact Us
            </button>
          </Link>
          <Link to="/login">
            <button className="px-5 py-2 rounded-lg border border-sky-200 bg-gradient-to-r from-sky-50 to-white text-sky-700 font-medium shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              Login
            </button>
          </Link>
          <Link to="/signup">
            <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-sky-400 via-indigo-400 to-sky-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200">
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* 🧠 Hero Section */}
      <main className="relative flex flex-col items-center justify-center text-center mt-24 px-6">
        {/* Badge */}
        <div className="flex items-center gap-2 px-4 py-1 border border-sky-200 bg-orange-200 rounded-full text-sm font-semibold tracking-wide backdrop-blur-md text-sky-700 hover:scale-105 transition-transform duration-200">
          Trusted by 5M+ Learners
          <span className="w-2.5 h-2.5 bg-sky-900 rounded-full animate-pulse hover:scale-125 transition-transform duration-200"></span>
        </div>

        {/* Headline */}
        <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-indigo-500 to-purple-600">
          <span className="underline decoration-sky-400">Consistency</span> and{" "}
          <span className="underline decoration-sky-400">Community</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-5 text-2xl text-sky-600/80 max-w-3xl font-semibold">
          Experience the future of learning with collaboration, growth, and fun.
        </p>

        {/* Description */}
        <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed">
          We provide a one-of-a-kind ecosystem designed for learning through
          experience — mentorship, peer learning, real-world projects, and
          interactive sessions that empower your career.
        </p>

        {/* Features */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {[
            ["fa-certificate", "Certificate"],
            ["fa-searchengin", "Doubt Solving"],
            ["fa-laptop-code", "Internship"],
            ["fa-headset", "Support Team"],
            ["fa-chalkboard-user", "Extra Classes"],
          ].map(([icon, text], i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/60 border border-slate-200/50 backdrop-blur-lg shadow-md text-sm transition-all hover:-translate-y-2 hover:shadow-lg duration-300"
            >
              <i className={`fa-solid ${icon} text-sky-500 text-xl`}></i>
              {text}
            </div>
          ))}
        </div>
      </main>
    </div>
    <Aboutus/>
    <Footer/>
    </>
  );
}

export default NavbarLayout;
