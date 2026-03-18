import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaGithub,
  FaXTwitter,
  FaLinkedin,
} from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
function Footer() {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  return (
    <>
      {/* Main Footer Section */}
      <footer className="w-full flex flex-col justify-center items-center text-slate-300 py-6 sm:py-8 md:py-10 bg-slate-900 border-t border-slate-800">
        <div className="w-full max-w-7xl px-3 sm:px-5 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
          {/* Products */}

          <div className="flex flex-col items-center lg:items-center">
            <h2 className="text-base sm:text-lg md:text-xl font-bold underline underline-offset-4 sm:underline-offset-6 md:underline-offset-8 decoration-blue-500 decoration-2">
              Products Links
            </h2>

            <ul className="flex flex-col mt-3 sm:mt-4 md:mt-5 gap-2 sm:gap-3 md:gap-4">
              {[
                {
                  name: "Upsc Courses",
                  link: "https://www.youtube.com/@PWOnlyIASUPSC",
                },
                {
                  name: "DSA Java Course",
                  link: "https://www.youtube.com/playlist?list=PLqM7alHXFySGwOTADxwHrgH8m_XpgrB-k",
                },
                {
                  name: "IIT Jee Courses",
                  link: "https://www.youtube.com/@PW-JEEWallah",
                },
                {
                  name: "Neet Courses",
                  link: "https://www.youtube.com/@PW-NEETWallah",
                },
                {
                  name: "Govt. Exams",
                  link: "https://www.youtube.com/@adda247",
                },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-1 sm:gap-2 hover:translate-x-1 sm:hover:translate-x-2 transition-all ease-in-out active:scale-95 hover:text-blue-400 text-xs sm:text-sm md:text-base"
                >
                  <FaArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* API Links */}

          <div className="flex flex-col items-center lg:items-center">
            <h2 className="text-base sm:text-lg md:text-xl font-bold underline underline-offset-4 sm:underline-offset-6 md:underline-offset-8 decoration-blue-500 decoration-2">
              Free API's Links
            </h2>

            <ul className="flex flex-col mt-3 sm:mt-4 md:mt-5 gap-2 sm:gap-3 md:gap-4">
              {[
                {
                  name: "Pokemon API",
                  link: "https://pokeapi.co/",
                },
                {
                  name: "Users API",
                  link: "https://jsonplaceholder.typicode.com/users",
                },
                {
                  name: "Marvel Movies API",
                  link: "https://jsonfakery.com/movies-list",
                },
                {
                  name: "Books API",
                  link: "https://openlibrary.org/developers/api",
                },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-1 sm:gap-2 hover:translate-x-1 sm:hover:translate-x-2 transition-all ease-in-out active:scale-95 hover:text-blue-400 text-xs sm:text-sm md:text-base"
                >
                  <FaArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Free Courses Links */}
          <div className="flex flex-col items-center lg:items-center">
            <h2 className="text-base sm:text-lg md:text-xl font-bold underline underline-offset-4 sm:underline-offset-6 md:underline-offset-8 decoration-blue-500 decoration-2">
              Free Course Links
            </h2>

            <ul className="flex flex-col mt-3 sm:mt-4 md:mt-5 gap-2 sm:gap-3 md:gap-4">
              {[
                {
                  name: "Development Course",
                  link: "https://www.youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w",
                },
                {
                  name: "Penetration Testing",
                  link: "https://www.youtube.com/playlist?list=PLOJR6EhNalnu7hgxu7QhA9GrF9i23JX9A",
                },
                {
                  name: "Data Science",
                  link: "https://www.youtube.com/playlist?list=PLVHgQku8Z936EUyyl9WKYkvbJ5lJqTHPx",
                },
                {
                  name: "DSA in C++",
                  link: "https://www.youtube.com/playlist?list=PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt",
                },
                {
                  name: "Ethical Hacking",
                  link: "https://www.youtube.com/playlist?list=PLwO5-rumi8A4J7h4Fm92TEC00gfZUk7ls",
                },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-1 sm:gap-2 hover:translate-x-1 sm:hover:translate-x-2 transition-all ease-in-out active:scale-95 hover:text-blue-400 text-xs sm:text-sm md:text-base"
                >
                  <FaArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Helpful Links */}
          <div className="flex flex-col items-center lg:items-center">
            <h2 className="text-base sm:text-lg md:text-xl font-bold underline underline-offset-4 sm:underline-offset-6 md:underline-offset-8 decoration-blue-500 decoration-2">
              Helpful Links
            </h2>

            <ul className="flex flex-col mt-3 sm:mt-4 md:mt-5 gap-2 sm:gap-3 md:gap-4">
              {[
                {
                  name: "Privacy Policy",
                  path: "/privacy-policy",
                },
                {
                  name: "Refund Policy",
                  path: "/refund-policy",
                },
                {
                  name: "Terms & Conditions",
                  path: "/terms-and-conditions",
                },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-1 sm:gap-2 hover:translate-x-1 sm:hover:translate-x-2 transition-all ease-in-out active:scale-95 hover:text-blue-400 text-xs sm:text-sm md:text-base"
                >
                  <FaArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h3 className="text-center mt-8 sm:mt-10 mb-[-20px] font-semibold text-sm sm:text-base md:text-lg">
          Copyright @ {year} | All rights reserved
        </h3>
      </footer>

      {/* Social Media Above Brand */}
      <div className="flex flex-col items-center mt-4 sm:mt-6">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold">
          Social Media Links
        </h3>
        <ul className="flex flex-wrap gap-3 sm:gap-4 md:gap-5 text-2xl sm:text-3xl md:text-4xl mt-3 sm:mt-4 justify-center">
          <a
            target="_blank"
            href="https://www.instagram.com/israfil_hussainn?igsh=MW1kdXFhYWthczQwYQ=="
          >
            <li className="hover:scale-125 transition">
              <FaInstagram className="cursor-pointer text-pink-500 w-8 h-8 sm:w-10 sm:h-10" />
            </li>
          </a>

          <a
            target="_blank"
            href="https://github.com/israfil-hussainn"
          >
            <li className="hover:scale-125 transition">
              <FaGithub className="cursor-pointer text-slate-400 w-8 h-8 sm:w-10 sm:h-10" />
            </li>
          </a>

          <a
            target="_blank"
            href="https://x.com/Israfilhussainn?t=tjkVnzoO8HoqkEdhWfCQaw&s=09"
          >
            <li className="hover:scale-125 transition">
              <FaXTwitter className="cursor-pointer text-slate-300 w-8 h-8 sm:w-10 sm:h-10" />
            </li>
          </a>

          <a
            target="_blank"
            href="https://www.linkedin.com/in/israfil-hussainn-8b8a2a191"
          >
            <li className="hover:scale-125 transition">
              <FaLinkedin className="cursor-pointer text-blue-500 w-8 h-8 sm:w-10 sm:h-10" />
            </li>
          </a>
        </ul>
      </div>

      {/* Brand Name */}
      <div className="w-full py-5 md:py-15 select-none ">
        <h1 className="text-center text-5xl md:text-8xl lg:text-8xl xl:text-9xl font-extrabold bg-gradient-to-r from-yellow-400  to-gray-500 bg-clip-text text-transparent">
          ZERO-BYTE
        </h1>
      </div>
    </>
  );
}

export default Footer;
