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
      <div className="relative min-h-screen flex flex-col justify-center items-center bg-slate-950 px-6 py-12 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-20 left-10 w-60 h-60 bg-blue-600/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-24 right-10 w-80 h-80 bg-purple-600/10 blur-3xl rounded-full"></div>

        {/* Contact Form + Info */}
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 w-full max-w-6xl">
          {/* Form */}
          <div className="flex-1 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 contactus-heading">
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
                className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all contactus-input"
              />
              <input
                type="email"
                placeholder="Your Email"
                name="email"
                id="email"
                value={userInput.email}
                onChange={handleUserInput}
                className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all contactus-input"
              />
              <input
                type="text"
                placeholder="Subject"
                name="subject"
                id="subject"
                value={userInput.subject}
                onChange={handleUserInput}
                className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all contactus-input"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                name="message"
                id="message"
                value={userInput.message}
                onChange={handleUserInput}
                className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all contactus-input resize-none h-32"
              ></textarea>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 contactus-button"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex-1 flex flex-col gap-4 sm:gap-6">
            {/* Phone */}
            <div className="flex items-center gap-3 sm:gap-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl p-4 sm:p-6 hover:scale-105 transition-transform shadow-lg">
              <FaPhoneAlt className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              <div>
                <p className="text-white font-semibold text-sm sm:text-base contactus-info-heading">Phone</p>
                <p className="text-slate-300 text-xs sm:text-sm contactus-info-text">+91 8603068709</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 sm:gap-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl p-4 sm:p-6 hover:scale-105 transition-transform shadow-lg">
              <FaEnvelope className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
              <div>
                <p className="text-white font-semibold text-sm sm:text-base contactus-info-heading">Email</p>
                <p className="text-slate-300 text-xs sm:text-sm contactus-info-text">info@zerobyte.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-3 sm:gap-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl p-4 sm:p-6 hover:scale-105 transition-transform shadow-lg">
              <FaMapMarkerAlt className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
              <div>
                <p className="text-white font-semibold text-sm sm:text-base contactus-info-heading">Address</p>
                <p className="text-slate-300 text-xs sm:text-sm contactus-info-text">
                  New Millat Colony, Nawada, Bihar – 805110
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <Link
                to="https://www.instagram.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-pink-400 text-3xl contactus-social-text"
              >
                <FaInstagram />
              </Link>
            
              <Link
                to="https://www.github.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-slate-400 text-3xl contactus-social-text"
              >
                <FaSquareGithub />
              </Link>
              <Link
                to="https://www.linkedin.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-blue-400 text-3xl contactus-social-text"
              >
                <FaLinkedinIn />
              </Link>
              <Link
                to="https://www.x.com"
                target="_blank"
                className="hover:scale-110 transition-transform text-slate-300 text-3xl contactus-social-text"
              >
                <FaSquareXTwitter />
              </Link>
            </div>

            {/* Contact Image */}
            <div className="mb-12 flex justify-center select-none">
              <img
                src={ContactIcon}
                alt="Contact Us"
                className="w-full max-w-lg rounded-2xl shadow-2xl border border-slate-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
