import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteCourse } from "../Redux/Slices/CourseSlice";
import toast from "react-hot-toast";

// -------------------- CourseCard Component --------------------
function CourseCard({ data }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Utility function: Format date into "Day Month Year"
  function formatDate(date) {
    if (!date) return "No validity date";
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }


  // -------------------- Handle Delete --------------------
  const handleDelete = () => {
    if (!data?._id) {
      toast.error("Course ID not found");
      return;
    }
    dispatch(deleteCourse(data._id)); 
  };

  // -------------------- Get Redux State --------------------
  const { courses } = useSelector((state) => state.course);

  // Check if this course is already purchased by user
  const hasCourse = courses?.some((c) => c._id === data._id);

  // "role" is coming from authSlice (Redux state)
  // It tells whether the user is "Admin" or "Student"
  const role = useSelector((state) => state?.auth?.role);

  // Card contains:
  return (
    <div className="w-[22rem] shadow-xl rounded-2xl overflow-hidden bg-white/95 dark:bg-slate-900/95 text-gray-900 dark:text-slate-100 border border-white/10 dark:border-slate-700/60 group hover:shadow-2xl hover:scale-105 transition-transform duration-300">
      {/* -------------------- Image Section -------------------- */}
      <div className="relative w-full aspect-w-16 aspect-h-9 overflow-hidden rounded-t-2xl">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={data?.avatar?.secure_url} // course thumbnail from backend
          alt="course thumbnail"
        />
        <span className="absolute top-3 left-3 bg-indigo-600/95 text-white font-semibold px-3 py-1 rounded-lg shadow-md text-sm backdrop-blur">
          {data?.courseType}
        </span>
      </div>

      {/* -------------------- Info Section -------------------- */}
      <div className="p-5 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100 truncate">
            {data?.courseName}
          </h2>

          {/* Price */}
          <div className="mt-3">
            <p className="text-sm text-gray-500 dark:text-slate-400">Course Price</p>
            <div className="flex items-baseline gap-2">
              {/* Show original price (cut-through) if available */}
              {data?.originalPrice && (
                <span className="text-gray-400 dark:text-slate-500 line-through text-sm">
                  ₹{data?.originalPrice}
                </span>
              )}
              {/* Show discounted price */}
              <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                ₹{data?.coursePrice}
              </span>
            </div>
          </div>

          {/* Dates */}
          <div className="flex gap-3 mt-3">
            <p className="px-3 py-1 text-xs font-medium bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-slate-200 rounded-lg">
              <span className="font-semibold text-indigo-600">Start:</span>{" "}
              {formatDate(data?.startDate)}
            </p>
            <p className="px-3 py-1 text-xs font-medium bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-slate-200 rounded-lg">
              <span className="font-semibold text-red-500">End:</span>{" "}
              {formatDate(data?.endDate)}
            </p>
          </div>
        </div>

        {/* -------------------- Action Buttons -------------------- */}
        <div className="flex gap-3">
          {/* If user already has this course OR user is Admin => Show "Study Now" */}
          {hasCourse || role === "Admin" || data?.coursePrice === 0 ? (
            <button
              onClick={() =>
                navigate(`/home/courses/view/${data._id}`)
              }
              className="mt-4 w-full py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
            >
              Study Now
            </button>
          ) : (
            // Else show "Buy Now"
            <button
              onClick={() =>
                navigate(`/home/courses/description/${data._id}`)
              }
              className="mt-4 w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
            >
              Buy Now
            </button>
          )}
        </div>

        {/* -------------------- Admin Only Buttons -------------------- */}
        {role === "Admin" && (
          <div className="flex gap-3">
            <button className="mt-4 w-full py-3 bg-indigo-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
            onClick={() =>
                navigate(`/home/admin/update-course/${data._id}`)
              }>
            Update Batch
            </button>
            <button
              className="mt-4 w-full py-3 bg-red-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
              onClick={handleDelete}
            >
              Delete Batch
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseCard;
