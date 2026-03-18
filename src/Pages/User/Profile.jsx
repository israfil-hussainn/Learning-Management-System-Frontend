import HomeLayout from "../../Layouts/HomeLayout";
import ChangeEmail from "./ChangeEmail";
import DeleteAccount from "./DeleteAccount";
import ChangePassword from "./ChangePassword";
import { FaCriticalRole } from "react-icons/fa";
import { MdExpandCircleDown } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import {
  FaUserCircle,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaVenusMars,
  FaCamera,
  FaBook,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { GetUserData, UpdateUser } from "../../Redux/Slices/AuthSlice";
import { useDispatch, useSelector } from "react-redux";
function Profile() {
  //Data come from local storage
  const userData = useSelector((state) => state.auth.data);
  //For handing change password and and delete account
  const [activeSection, setActiveSection] = useState("profile");
  const dispatch = useDispatch();

  const role = useSelector((state) => state?.auth?.role);
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

  const [isEditing, setIsEditing] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [formData, setFormData] = useState({
    name: userData?.name || "",
    mobileNumber: userData?.mobileNumber || "",
    country: userData?.country || "",
    gender: userData?.gender || "",
    previewImage: "",
    avatar: undefined,
    teacherExperience: userData?.teacherExperience || "",
    teacherSubjects: userData?.teacherSubjects || "",
    teacherBio: userData?.teacherBio || "",
  });

  // Fetch user data for
  useEffect(() => {
    dispatch(GetUserData());
  }, [dispatch]);

  function handleImageUpload(e) {
    const uploadedImage = e.target.files[0];
    if (uploadedImage) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.addEventListener("load", function () {
        setFormData((prev) => ({
          ...prev,
          previewImage: this.result,
          avatar: uploadedImage,
        }));
      });
    }
  }

  function handleUserInput(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const handleSave = async () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("mobileNumber", formData.mobileNumber);
    data.append("country", formData.country);
    data.append("gender", formData.gender);
    data.append("teacherExperience", formData.teacherExperience);
    data.append("teacherSubjects", formData.teacherSubjects);
    data.append("teacherBio", formData.teacherBio);
    if (formData.avatar) {
      data.append("avatar", formData.avatar);
    }

    await dispatch(UpdateUser(data));
    setIsEditing(false);
  };

  function renderSection() {
    if (activeSection === "profile") {
      return (
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl">
          <div className="flex justify-between">
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-white/70">
              <FaUser className="text-blue-400" /> Personal Information
            </h3>
            <button
              className={`w-18 h-8 text-center rounded-lg font-semibold cursor-pointer active:scale-95 transition
    ${
      isEditing
        ? "bg-green-500 hover:bg-green-600 text-white" // Save mode
        : "bg-slate-600 hover:bg-slate-700 text-white" // Edit mode
    }`}
              onClick={() => {
                if (isEditing) handleSave();
                else setIsEditing(true);
              }}
            >
              {isEditing ? "Save" : "Edit"}
            </button>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-slate-400 text-sm">Full Name</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaUser className="text-blue-400" />
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleUserInput}
                      className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                    />
                  ) : (
                    <span className="ml-2">
                      {userData?.name || "Not provided"}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm">Email</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaEnvelope className="text-blue-400" />{" "}
                  {userData?.email || "Not provided"}
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm">Mobile</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaPhone className="text-blue-400" />{" "}
                  {isEditing ? (
                    <input
                      type="text"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleUserInput}
                      className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                    />
                  ) : (
                    <span className="ml-2">
                      {userData?.mobileNumber || "Not provided"}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm">Country</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaGlobe className="text-blue-400" />{" "}
                  {isEditing ? (
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleUserInput}
                      className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                    />
                  ) : (
                    <span className="ml-2">
                      {userData?.country || "Not provided"}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm">Gender</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaVenusMars className="text-blue-400" />{" "}
                  {isEditing ? (
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleUserInput}
                      className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                    >
                      <option value="notPrefered">Not Prefered</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="others">Others</option>
                    </select>
                  ) : (
                    <span className="ml-2">
                      {userData?.gender || "Not provided"}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm">Role</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                  <FaCriticalRole className="text-blue-400" />{" "}
                  {userData?.role || "Not provided"}
                </div>
              </div>
              {/* 
              <div>
                <label className="text-slate-400 text-sm">IsVerified</label>
                <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                <FaCriticalRole className="text-blue-400"/> {" "}
                  {userData?.isVerified || "Not provided"}
                </div>
              </div> */}

              {isLoggedIn && role === "Teacher" && (
                <div>
                  <label className="text-slate-400 text-sm">Experience</label>
                  <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                    <MdExpandCircleDown className="text-blue-400" />{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        name="teacherExperience"
                        value={formData.teacherExperience}
                        onChange={handleUserInput}
                        className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                      />
                    ) : (
                      <span className="ml-2">
                        {userData?.teacherExperience || "Not provided"}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {isLoggedIn && role === "Teacher" && (
                <div>
                  <label className="text-slate-400 text-sm">Subject Teach</label>
                  <div className="px-4 py-3 bg-slate-800/30 rounded-xl flex items-center gap-2 text-white">
                    <FaBook className="text-blue-400" />{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        name="teacherSubjects"
                        value={formData.teacherSubjects}
                        onChange={handleUserInput}
                        className="ml-2 bg-slate-800/80 text-white px-2 py-1 rounded-md outline-none w-full"
                      />
                    ) : (
                      <span className="ml-2">
                        {userData?.teacherSubjects || "Not provided"}
                      </span>
                    )}
                  </div>
                </div>
              )}
              {isLoggedIn && role === "Teacher" && (
                <div>
                  <label className="text-slate-400 text-sm">
                    Educational Biodata
                  </label>
                  <div className="px-2 py-2 bg-slate-800/30 rounded-xl flex items-center gap-2 w-3xl text-white">
                    <FaBook className="text-blue-400" />{" "}
                    {isEditing ? (
                      <textarea
                        value={formData.teacherBio}
                        onChange={handleUserInput}
                        name="teacherBio"
                        id="teacherBio"
                        className="ml-2 bg-slate-800/80 text-white  rounded-md outline-none w-full p-3  h-50"
                      ></textarea>
                    ) : (
                      <span className="ml-2 h-auto">
                        {userData?.teacherBio || "Not provided"}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      );
    } else if (activeSection === "password") {
      return <ChangePassword />;
    } else if (activeSection === "email") {
      return <ChangeEmail />;
    } else if (activeSection === "delete") {
      return <DeleteAccount />;
    }
  }

  return (
    <HomeLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent pb-2">
              Profile Settings
            </h1>
            <p className="text-slate-400 mt-2">
              Manage your account settings and preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl text-center">
                <div className="relative inline-block w-24 h-24">
                  {isEditing ? (
                    formData.previewImage ? (
                      <img
                        className="w-24 h-24 rounded-full border-3 border-blue-500 shadow-xl object-cover"
                        src={formData.previewImage}
                        alt="Preview"
                      />
                    ) : (
                      <label
                        htmlFor="avatarUpload"
                        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 rounded-full transition-opacity duration-300 cursor-pointer border-2 border-white scale-110"
                      >
                        <FaCamera className="text-white text-2xl mb-1" />
                        <span className="text-white font-bold text-sm scale-95">
                          Upload Image
                        </span>
                        <input
                          onChange={handleImageUpload}
                          type="file"
                          id="avatarUpload"
                          name="avatarUpload"
                          className="hidden"
                          accept="image/*"
                        />
                      </label>
                    )
                  ) : userData?.avatar?.secure_url ? (
                    <img
                      src={userData.avatar.secure_url}
                      alt="Profile"
                      className="w-24 h-24 rounded-full border-3 border-blue-500 shadow-xl object-cover scale-110 cursor-pointer hover:scale-125 transition-transform"
                      onClick={() => setShowImageModal(true)}
                    />
                  ) : (
                    <FaUserCircle className="w-24 h-24 text-slate-400" />
                  )}
                </div>

                <h2 className="text-xl font-bold mt-4 text-white/80">
                  {userData?.name}
                </h2>
                <p className="text-blue-400 text-sm">{userData?.role}</p>
                <p className="text-slate-400 text-sm truncate">
                  {userData?.email}
                </p>
                {isLoggedIn && role === "Teacher" && (
                  <p className="text-green-400 text-sm font-semibold truncate bg-green-500/20 mt-2 w-1/2 mx-auto rounded-md flex justify-center items-center gap-2 outline-1 outline-green-700">
                    <IoMdCheckmarkCircleOutline /> {userData?.isVerified}
                  </p>
                )}
                <nav className="space-y-2 mt-6">
                  <button
                    onClick={() => setActiveSection("profile")}
                    className={`w-full px-4 py-3 rounded-xl transition ${
                      activeSection === "profile"
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-700/50"
                    }`}
                  >
                    Profile Settings
                  </button>
                  <button
                    onClick={() => setActiveSection("password")}
                    className={`w-full px-4 py-3 rounded-xl transition ${
                      activeSection === "password"
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-700/50"
                    }`}
                  >
                    Change Password
                  </button>
                  <button
                    onClick={() => setActiveSection("email")}
                    className={`w-full px-4 py-3 rounded-xl transition ${
                      activeSection === "email"
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-700/50"
                    }`}
                  >
                    Change Email
                  </button>
                  <button
                    onClick={() => setActiveSection("delete")}
                    className={`w-full px-4 py-3 rounded-xl transition ${
                      activeSection === "delete"
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:bg-slate-700/50"
                    }`}
                  >
                    Delete Account
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Section */}
            <div className="lg:col-span-3">{renderSection()}</div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-2xl max-h-[80vh]">
            <img
              src={userData?.avatar?.secure_url}
              alt="Profile Full Size"
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              onClick={() => setShowImageModal(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </HomeLayout>
  );
}
export default Profile;
