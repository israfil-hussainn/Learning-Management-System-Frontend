import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaSquareXTwitter, FaSquareGithub } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { ContactUs } from "../Redux/Slices/DoubtSlice";
import ContactIcon from "../assets/Images/contact.png";
import { useState } from "react";
import { useDispatch } from "react-redux";

export default function Contactus() {
  const dispatch = useDispatch();
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserInput({
      ...userInput,
      [name]: value,
    });
  }

  async function onFormSubmit(e) {
    e.preventDefault();

    // ✅ FormData banana
    const response = await dispatch(ContactUs(userInput));

    if (response?.payload) {
      setUserInput({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  }
  return (
    <section>
      <div className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-white via-blue-50 to-indigo-100 px-6 py-12 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-20 left-10 w-60 h-60 bg-indigo-300/30 blur-3xl rounded-full"></div>
        <div className="absolute bottom-24 right-10 w-80 h-80 bg-pink-300/30 blur-3xl rounded-full"></div>

        {/* Contact Form + Info */}
        <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl">
          {/* Form */}
          <div className="flex-1 bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={onFormSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                id="name"
                value={userInput.name}
                onChange={handleUserInput}
                className="p-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                name="email"
                id="email"
                value={userInput.email}
                onChange={handleUserInput}
                className="p-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                placeholder="Subject"
                name="subject"
                id="subject"
                value={userInput.subject}
                onChange={handleUserInput}
                className="p-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                name="message"
                id="message"
                value={userInput.message}
                onChange={handleUserInput}
                className="p-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              ></textarea>
              <button
                type="submit"
                className="mt-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white font-semibold shadow-lg hover:scale-105 transition-transform"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Phone */}
            <div className="flex items-center gap-4 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 backdrop-blur-md border border-gray-200 rounded-2xl p-4 hover:scale-105 transition-transform shadow-md">
              <FaPhoneAlt className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="text-gray-900 font-semibold">Phone</p>
                <p className="text-gray-700">+91 8603068709</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 backdrop-blur-md border border-gray-200 rounded-2xl p-4 hover:scale-105 transition-transform shadow-md">
              <FaEnvelope className="w-6 h-6 text-purple-600" />
              <div>
                <p className="text-gray-900 font-semibold">Email</p>
                <p className="text-gray-700">info@zerobyte.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4 bg-gradient-to-br from-pink-100 via-indigo-50 to-purple-100 backdrop-blur-md border border-gray-200 rounded-2xl p-4 hover:scale-105 transition-transform shadow-md">
              <FaMapMarkerAlt className="w-6 h-6 text-pink-600" />
              <div>
                <p className="text-gray-900 font-semibold">Address</p>
                <p className="text-gray-700">
                  New Millat Colony, Nawada, Bihar – 805110
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <Link
                to="https://www.instagram.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-pink-500 text-3xl"
              >
                <FaInstagram />
              </Link>
            
              <Link
                to="https://www.github.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-gray-800 text-3xl"
              >
                <FaSquareGithub />
              </Link>
              <Link
                to="https://www.linkedin.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-blue-700 text-3xl"
              >
                <FaLinkedinIn />
              </Link>
              <Link
                to="https://www.x.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-gray-700 text-3xl"
              >
                <FaSquareXTwitter />
              </Link>
            </div>

            {/* Contact Image */}
            <div className="mb-12 flex justify-center select-none">
              <img
                src={ContactIcon}
                alt="Contact Us"
                className="w-full max-w-lg rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
