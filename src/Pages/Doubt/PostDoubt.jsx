import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";
import {
  createDoubt,
  ShowDoubt,
  updateDoubt,
  deleteDoubt,
} from "../../Redux/Slices/DoubtSlice";
import HomeLayout from "../../Layouts/HomeLayout";
import { GetUserData } from "../../Redux/Slices/AuthSlice";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const PostDoubt = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { doubt, loading, error } = useSelector((state) => state.doubt);
  const { data: user } = useSelector((state) => state.auth);
  const currentUserId = user?._id || null;

  const [message, setMessage] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const messagesEndRef = useRef(null);

  const [editingDoubt, setEditingDoubt] = useState(null);
  const [editMessage, setEditMessage] = useState("");

  useEffect(() => {
    dispatch(GetUserData());
    dispatch(ShowDoubt());
  }, [dispatch]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [doubt]);

  function handleUserInput(e) {
    setMessage(e.target.value);
  }

  async function onSubmitForm(e) {
    e.preventDefault();
    if (!message.trim()) return;

    await dispatch(createDoubt(message));
    setMessage("");
    await dispatch(ShowDoubt());
  }

  return (
    <HomeLayout>
      <div className="min-h-screen flex flex-col bg-gray-800">
        {/* Doubts list */}
        <div className="flex-1 overflow-y-auto max-w-3xl mx-auto w-full p-4 space-y-4 bg-gray-700 rounded-md">
          {loading && <p className="text-gray-500 text-center">Loading...</p>}
          {error && <p className="text-red-500 text-center">{error}</p>}

          {Array.isArray(doubt) && doubt.length > 0 ? (
            doubt.map((d) => {
              const isMine = d?.userId?._id === currentUserId;

              return (
                <div
                  key={d._id}
                  className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-xs p-3 rounded-2xl shadow 
            ${isMine ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      {/* ✅ If editing this doubt */}
                      {editingDoubt === d._id ? (
                        <div className="flex-1">
                          <textarea
                            value={editMessage}
                            onChange={(e) => setEditMessage(e.target.value)}
                            className="w-full p-2 border rounded text-black"
                          />
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={async () => {
                                await dispatch(
                                  updateDoubt({
                                    doubtId: editingDoubt,
                                    message: editMessage,
                                  })
                                );
                                setEditingDoubt(null);
                                setEditMessage("");
                                dispatch(ShowDoubt()); // refresh after edit
                              }}
                              className="bg-green-500 px-3 py-1 rounded text-white"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setEditingDoubt(null);
                                setEditMessage("");
                              }}
                              className="bg-gray-500 px-3 py-1 rounded text-white"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="flex-1">{d.message}</p>
                      )}

                      {/* Menu button */}
                      {isMine && editingDoubt !== d._id && (
                        <div className="relative">
                          <button
                            onClick={() =>
                              setOpenMenu(openMenu === d._id ? null : d._id)
                            }
                            className="p-1 rounded-full hover:bg-black/10"
                          >
                            <BsThreeDotsVertical />
                          </button>

                          {openMenu === d._id && (
                            <div className="absolute right-0 mt-1 w-24 bg-white text-black rounded-lg shadow-lg z-10">
                              <button
                                onClick={() => {
                                  setEditingDoubt(d._id);
                                  setEditMessage(d.message);
                                  setOpenMenu(null);
                                }}
                                className="block w-full text-left px-3 py-1 hover:bg-gray-200"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  dispatch(deleteDoubt({ doubtId: d._id }));
                                  setOpenMenu(null);
                                }}
                                className="block w-full text-left px-3 py-1 hover:bg-gray-200"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <small className="block text-xs mt-1 opacity-75">
                      {d.userId?.name || "Unknown"} •{" "}
                      {new Date(d.createdAt).toLocaleTimeString()}
                    </small>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 text-center">No doubts yet</p>
          )}

          {/* 👇 Yeh div hamesha last me hota hai */}
          <div ref={messagesEndRef} />
        </div>

        {/* Post doubt form */}
        <div className="sticky bottom-0 shadow-lg w-full">
          <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-xl font-bold mb-2 text-white/90">
              Ask and Solve Doubt
            </h2>
            <form onSubmit={onSubmitForm} className="flex gap-2">
              <textarea
                value={message}
                onChange={handleUserInput}
                className="flex-1 border-2 rounded-xl p-3 resize-none text-white/90 outline-none placeholder:text-white/90"
                rows="1"
                placeholder="Type your doubt here..."
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                {loading ? "Posting..." : "Post Doubt"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
};

export default PostDoubt;
