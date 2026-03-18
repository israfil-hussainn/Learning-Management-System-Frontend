import { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { DeleteAccount as DeletePermanent } from "../../Redux/Slices/AuthSlice";
function DeleteAccount() {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    password: "",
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
        DeletePermanent({
          password: formData.password,
        })
      );
      setFormData({ password: "" });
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
            <FaTrashAlt className="text-red-400" />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-white">
            Delete Account Permanently
          </h3>
          <p className="text-slate-400 mb-6">
            Permanently delete your account. This action cannot be undone.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors"
          >
            Delete Account
          </button>
        </div>
      ) : (
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl">
          <FaAngleDoubleLeft
            size={24}
            className="cursor-pointer text-slate-400 hover:text-white transition-colors"
            onClick={() => setShowForm(false)}
          />
          <h3 className="text-3xl font-bold text-center mb-6 text-white underline underline-offset-8 decoration-red-400 flex justify-center items-center gap-2">
            <FaTrashAlt className="text-red-500 size-10 mt-2" />
            Delete Account
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex justify-center items-center flex-col gap-5 mt-15">
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                id="password"
                className="w-1/2 px-3 py-2 rounded-lg text-white bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500 placeholder-slate-500"
                value={formData.password}
                onChange={handleUserInput}
              />
            </div>
            <div className="flex justify-center mt-5">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-red-600 text-white font-semibold transition transform hover:scale-105 active:scale-95 cursor-pointer hover:bg-red-700"
                onClick={() => alert("Confirm Permanent Delete")}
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

export default DeleteAccount;
