import { useNavigate } from "react-router-dom";
import NotFoundImg from "../assets/Images/PageNotFound.png";

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-grey-800 via-gray-500 to-gray-900 overflow-hidden px-6">

      {/* Background circle with 404 text */}
      <div className="relative w-80 h-80 rounded-full bg-yellow-400/70 flex items-center justify-center z-0">
        {/* 404 text in the center */}
        <span className="absolute text-9xl font-extrabold select-none">
          404
        </span>

        {/* Image bouncing inside the circle */}
        <img
          src={NotFoundImg}
          alt="Page Not Found"
          className="w-90 rounded-full mb-50 shadow-2xl animate-bounce select-none"
        />
      </div>

      {/* Right below the circle: Text and Button */}
      <div className="absolute bottom-20 flex flex-col items-center gap-4 z-10 text-center px-4">
        <p className="text-2xl md:text-4xl font-extrabold  text-green-950 animate-fade-in">
          Oops! Page not found.
        </p>
        <button
  onClick={() => navigate(-1)}
  className="
    mt-4 px-16 py-3 
    text-2xl
    bg-gradient-to-b from-blue-600 
    cursor-pointer
    text-white font-bold rounded-xl 
    shadow-2xl 
    transform transition-transform duration-300 
    hover:scale-105 hover:shadow-pink-500/50 hover:shadow-lg 
    relative overflow-hidden
    after:absolute after:top-0 after:left-[-75%] after:w-3/4 after:h-full after:bg-white/20 after:rotate-12 after:blur-xl after:transition-all after:duration-500 hover:after:left-[125%]
  "
>
  Go Back
</button>

      </div>

      {/* Additional floating background circles */}
      <div className="absolute top-10 left-10 w-56 h-56 bg-yellow-100 rounded-full animate-pulse blur-3xl z-0"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-200/30 rounded-full animate-pulse blur-3xl z-0"></div>
    </div>
  );
}

export default PageNotFound;
