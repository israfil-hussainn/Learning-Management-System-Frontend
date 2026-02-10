import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  AddReview,
  DeleteReview,
  GetReview,
} from "../Redux/Slices/ReviewSlice";
import { motion } from "framer-motion";
import { Pencil, Trash2, Star } from "lucide-react";

function ReviewPage() {
  const { courseId } = useParams();
  const { reviewData } = useSelector((state) => state.review);
  const dispatch = useDispatch();
  //For stars
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (!courseId) return;
    dispatch(GetReview(courseId));
  }, [courseId, dispatch]);

  //Taking User Input And Dispatch
  const [userInput, setUserInput] = useState({
    review: "",
    stars: "",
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
    const response = await dispatch(AddReview({ data: userInput, courseId }));

    if (response?.payload) {
      setUserInput({
        review: "",
        stars: "",
      });
      setRating(0);
      setHover(0);
    }
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full max-w-5xl mx-auto mt-10 bg-white rounded-3xl shadow-2xl p-6 md:p-10"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
        Course Reviews
      </h2>

      {/* 🧾 Write Review Section — moved to top */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-10 px-6 py-2 rounded-2xl bg-gradient-to-r from-blue-50 to-blue-50 shadow-md"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Write Your Review ✍️
        </h3>

        <form onSubmit={onFormSubmit} className="space-y-2">
          {/* 💬 Review Text */}
          <textarea
            placeholder="Share your thoughts about this course..."
            name="review"
            id="review"
            value={userInput.review}
            onChange={handleUserInput}
            className="w-full border border-black/40 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            rows="5"
          />

          {/* Submit Button and Star Rating */}
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => {
                    setRating(num);
                    setUserInput({ ...userInput, stars: Number(num) }); // ✅ convert to Number
                  }}
                  onMouseEnter={() => setHover(num)}
                  onMouseLeave={() => setHover(0)}
                  className="focus:outline-none"
                >
                  <Star
                    size={28}
                    className={`transition-all ${
                      num <= (hover || rating)
                        ? "text-yellow-400 fill-yellow-400 scale-110"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-3 text-sm text-gray-600">
                {rating ? `${rating} / 5` : "Select rating"}
              </span>
            </div>

            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition font-semibold shadow"
            >
              Submit
            </button>
          </div>
        </form>
      </motion.div>

      {/* 💬 Reviews List */}
      <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 scroll-smooth">
        {reviewData && reviewData.length > 0 ? (
          reviewData.map((r) => (
            <motion.div
              key={r._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg bg-gradient-to-r from-gray-50 to-white transition-all"
            >
              <div className="flex justify-between items-start">
                {/* User Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                    {r.userId?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {r.userId?.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Action Icons */}
                <div className="flex gap-3 text-gray-500">
                  <button
                    onClick={() => {
                      dispatch(DeleteReview({ courseId, reviewId: r._id }));
                    }}
                    className="hover:text-red-600 transition cursor-pointer"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Review Content */}
              <div className="mt-3">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-500 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{r.review}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 text-center italic">No reviews yet.</p>
        )}
      </div>
    </motion.div>
  );
}

export default ReviewPage;
