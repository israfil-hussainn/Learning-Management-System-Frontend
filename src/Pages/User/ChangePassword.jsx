import { FaKey } from "react-icons/fa";
import { useState } from "react";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { UpdatePassword } from "../../Redux/Slices/AuthSlice";
function ChangePassword() {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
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
        UpdatePassword({
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        })
      );
      setFormData({ oldPassword: "", newPassword: "" });
      setShowForm(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {!showForm ? (
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl text-center">
          <div className="text-6xl mb-4">
            <FaKey className="text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-white">Change Password</h3>
          <p className="text-slate-400 mb-6">
            Update your account password regularly to keep your account secure.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Change Password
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
            <FaKey className="text-blue-500 size-10 mt-2" />
            Change Password
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex justify-center items-center flex-col gap-5 mt-15">
              <input
                type="password"
                name="oldPassword"
                id="oldPassword"
                placeholder="Enter old Password"
                className="w-1/2 px-3 py-2 rounded-lg text-white bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
                value={formData.oldPassword}
                onChange={handleUserInput}
              />
              <input
                type="password"
                name="newPassword"
                placeholder="Enter new Password"
                id="newPassword"
                className="w-1/2 px-3 py-2 rounded-lg text-white bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
                value={formData.newPassword}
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

export default ChangePassword;
