import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AddSubjects, fetchCourseSubjects } from "../Redux/Slices/CourseSlice";
import { useNavigate, useParams } from "react-router-dom";



function SubjectBox({children}) {
    const { courseId } = useParams();
    const navigate = useNavigate();
      const role = useSelector((state) => state?.auth?.role);
      const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

      const dispatch = useDispatch();

        const [showBox, setShowBox] = useState(false);

          const [userInput, setUserInput] = useState({
            name: " ",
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
        
            // ✅ JSON send
            const subjectData = {
              name: userInput.name,
            };
        
            // ✅ dispatch me FormData bhejna
            const response = await dispatch(
              AddSubjects({ courseId, data: subjectData })
            );
            await dispatch(fetchCourseSubjects(courseId));
        
            if (response?.payload) {
              setUserInput({ name: "" });
              setShowBox(false);
              navigate(`/home/courses/view/${courseId}`);
            }
          }
  return (
    <>
      {isLoggedIn && role === "Admin" && (
        <div className="">
          {/* Add Subject Card */}
          <div
            onClick={() => setShowBox(true)} // click karne pe box open
            className="group relative bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center justify-center text-center hover:-translate-y-1 cursor-pointer mt-8"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-3xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300">
              +
            </div>

            <h3 className="text-lg font-semibold text-gray-800">Add Subject</h3>
            <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-3 opacity-70"></div>
          </div>

          {/* Box for Adding Subject */}
          {showBox && (
            <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
              <form onSubmit={onFormSubmit} on>
                <div className="bg-white rounded-2xl p-6 shadow-2xl w-96 relative">
                  <h2 className="text-xl font-semibold mb-4 text-center">
                    Add New Subject
                  </h2>

                  <input
                    type="text"
                    name="name"
                    value={userInput.name}
                    onChange={handleUserInput}
                    placeholder="Enter subject name"
                    className="w-full border px-3 py-2 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowBox(false)}
                      className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
      {children}
    </>
  );
}

export default SubjectBox;
