import { useState } from "react";
import { CiCircleChevLeft, CiCircleChevRight } from "react-icons/ci";
import { FaArrowsTurnRight } from "react-icons/fa6";

const arr = [
  "https://images.unsplash.com/photo-1558637845-c8b7ead71a3e?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1599154456742-c82164d2dfb0?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1559511331-6a3a4e72f588?q=80&w=947&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1567196884944-1b4b8f630560?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1566389437851-a35bddb62402?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1605804097539-f7b052b4960d?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1605804097616-ed12e891e514?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.pexels.com/photos/158063/bellingrath-gardens-alabama-landscape-scenic-158063.jpeg",
  "https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg",
  "https://images.unsplash.com/photo-1599454100789-b211e369bd04?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1006",
  "https://images.unsplash.com/photo-1566389437851-a35bddb62402?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871",
  "https://images.unsplash.com/flagged/photo-1556669546-b1f29875df1c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
  "https://images.unsplash.com/photo-1599522336242-0db868a98cb1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032",
  "https://images.unsplash.com/photo-1662109141427-7124c4428585?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1031",
];

function Carousel() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? arr.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === arr.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
    <h1 className=" text-5xl text-center mb-10 font-extrabold mt-[-2rem] text-gradient-to-br from-yellow-500 via-black to-blue-700">Nature in One Line</h1>
    <div className="flex w-full mt-[-1rem]">
    <div className="flex flex-col w-full  bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-lg">
      <div className="absolute bottom-100 left-10 w-150 h-50 bg-yellow-500/25 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-[37rem] h-50 bg-yellow-500/20 blur-3xl rounded-full"></div>

      {/* Carousel */}
      <div className=" h-[400px] rounded-lg  relative overflow-hidden shadow-lg p-1 pb-5 shadow-blue-950 lg:w-280 lg:h-115">
        {/* Image */}
        <img
          src={arr[index]}
          alt="carousel"
          className="w-full h-full object-cover transition-all duration-500 rounded-lg"
        />

        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 transition"
        >
          <CiCircleChevLeft className="text-3xl" />
        </button>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 transition"
        >
          <CiCircleChevRight className="text-3xl" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-1 w-full flex justify-center gap-2 ">
          {arr.map((_, i) => (
            <span
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                i === index ? "bg-white" : "bg-gray-900"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
    </div>
    </>
  );
}

export default Carousel;
