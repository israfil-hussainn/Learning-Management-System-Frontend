import { useState } from "react";
import { MdOutlineMailLock } from "react-icons/md";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { UpdateEmail } from "../../Redux/Slices/AuthSlice";

export default function ChangeEmail() {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    password: "",
    email: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const handleSave = async (e) => {
    e.preventDefault();
    const data = new FormData();

    try {
      await dispatch(
        UpdateEmail({
          password: formData.password,
          email: formData.email,
        })
      );
      setFormData({ password: "", email: "" });
      setShowForm(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w mx-auto mt-10">
      {!showForm ? (
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl text-center">
          <div className="text-6xl mb-4">
            <MdOutlineMailLock className="text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-white">Change Email</h3>
          <p className="text-slate-400 mb-6">
            Update your account email. Make sure new email is accessible to
            receive notifications.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Change Email
          </button>
        </div>
      ) : (
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl">
          <FaAngleDoubleLeft
            size={24}
            className="cursor-pointer text-slate-400 hover:text-white transition-colors"
            onClick={() => setShowForm(false)}
          />
          <h3 className="text-3xl font-bold text-center mb-6 text-white underline underline-offset-8 decoration-blue-400 flex justify-center items-center gap-2">
            <MdOutlineMailLock className="text-blue-500 size-10 mt-2" />
            Update Email
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex justify-center items-center flex-col gap-5 mt-15">
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter Password"
                className="w-1/2 px-3 py-2 rounded-lg text-white bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
                value={formData.password}
                onChange={handleUserInput}
              />
              <input
                type="email"
                name="email"
                placeholder="Enter new Email"
                id="email"
                className="w-1/2 px-3 py-2 rounded-lg text-white bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
                value={formData.email}
                onChange={handleUserInput}
              />
            </div>
            <div className="flex justify-center mt-5">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold transition transform hover:scale-105 active:scale-95 cursor-pointer hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
