import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  createDoubt,
  ShowDoubt,
  updateDoubt,
  deleteDoubt,
} from "../../Redux/Slices/DoubtSlice";
import HomeLayout from "../../Layouts/HomeLayout";
import { GetUserData } from "../../Redux/Slices/AuthSlice";
import { BsThreeDotsVertical } from "react-icons/bs";


const PostDoubt = () => {
  const dispatch = useDispatch();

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
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
        {/* Doubts list */}
        <div className="flex-1 overflow-y-auto max-w-3xl mx-auto w-full p-4 space-y-4 rounded-2xl border border-slate-700/60 bg-slate-900/40 backdrop-blur shadow-lg">
          {loading && (
            <p className="text-slate-300/80 text-center">Loading...</p>
          )}
          {error && <p className="text-rose-400 text-center">{error}</p>}

          {Array.isArray(doubt) && doubt.length > 0 ? (
            doubt.map((d) => {
              const isMine = d?.userId?._id === currentUserId;

              return (
                <div
                  key={d._id}
                  className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-xs p-3 rounded-2xl shadow border 
            ${isMine ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-white/10" : "bg-slate-900/60 text-slate-100 border-slate-700/60"}`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      {/* ✅ If editing this doubt */}
                      {editingDoubt === d._id ? (
                        <div className="flex-1">
                          <textarea
                            value={editMessage}
                            onChange={(e) => setEditMessage(e.target.value)}
                            className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-slate-100 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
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
                              className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1 rounded-lg text-white"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setEditingDoubt(null);
                                setEditMessage("");
                              }}
                              className="bg-slate-600 hover:bg-slate-700 px-3 py-1 rounded-lg text-white"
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
                            className="p-1 rounded-full hover:bg-white/10"
                          >
                            <BsThreeDotsVertical />
                          </button>

                          {openMenu === d._id && (
                            <div className="absolute right-0 mt-1 w-28 rounded-xl border border-slate-700/60 bg-slate-950 text-slate-100 shadow-xl z-10 overflow-hidden">
                              <button
                                onClick={() => {
                                  setEditingDoubt(d._id);
                                  setEditMessage(d.message);
                                  setOpenMenu(null);
                                }}
                                className="block w-full text-left px-3 py-2 hover:bg-slate-800"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  dispatch(deleteDoubt({ doubtId: d._id }));
                                  setOpenMenu(null);
                                }}
                                className="block w-full text-left px-3 py-2 hover:bg-slate-800"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <small
                      className={`block text-xs mt-1 ${
                        isMine ? "text-white/70" : "text-slate-400"
                      }`}
                    >
                      {d.userId?.name || "Unknown"} •{" "}
                      {new Date(d.createdAt).toLocaleTimeString()}
                    </small>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-slate-300/80 text-center">No doubts yet</p>
          )}

          {/* 👇 Yeh div hamesha last me hota hai */}
          <div ref={messagesEndRef} />
        </div>

        {/* Post doubt form */}
        <div className="sticky bottom-0 w-full border-t border-slate-800/60 bg-slate-950/70 backdrop-blur shadow-lg">
          <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-xl font-bold mb-2 text-white/90">
              Ask and Solve Doubt
            </h2>
            <form onSubmit={onSubmitForm} className="flex gap-2">
              <textarea
                value={message}
                onChange={handleUserInput}
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950/60 p-3 resize-none text-slate-100 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
                rows="1"
                placeholder="Type your doubt here..."
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-indigo-500 hover:to-purple-500"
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
