import { useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { useDispatch, useSelector } from "react-redux";
import { getCourseById } from "../../Redux/Slices/CourseSlice";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { createOrder, verifyPayment } from "../../Redux/Slices/RazorpaySlice";
import DescriptionPage from "../../Layouts/DescriptionPage";
import {
  FaBook,
  FaClock,
  FaCalendarAlt,
  FaHourglassEnd,
} from "react-icons/fa";

function CourseDesc() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { singleCourse } = useSelector((state) => state.course);

  useEffect(() => {
    if (id) {
      dispatch(getCourseById(id));
    }
  }, [id, dispatch]);

  function formatDate(date) {
    if (!date) return;
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
  ///for user info
  const userData = useSelector((state) => state.auth.data);

  const { order, loading } = useSelector((state) => state.payment);
  //For Payment
  const handleBuy = async () => {
    try {
      // 1️⃣ Create order
      const data = await dispatch(createOrder({ courseId: id })).unwrap();

      // 2️⃣ Razorpay options
      const options = {
        key: data.key,
        amount: data.amount * 100, // paisa me
        currency: data.currency,
        order_id: data.orderId,
        name: singleCourse.courseName,
        description: "Course Purchase",
        handler: async function (response) {
          try {
            // 3️⃣ Verify payment
            await dispatch(
              verifyPayment({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                signature: response.razorpay_signature,
              })
            ).unwrap();

            // Payment successful → redirect success page
            navigate("/home/payment-success");
          } catch (err) {
            // Verification failed → redirect failed page
            navigate("/home/payment-failed");
          }
        },
        modal: {
          ondismiss: function () {
            // User closed the Razorpay popup → failed page
            navigate("/home/payment-failed");
          },
        },
        prefill: {
          name: userData?.name || "Guest User",
          email: userData?.email || "guest@example.com",
        },
        theme: {
          color: "#4f46e5",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      navigate("/home/payment-failed");
    }
  };

  return (
    <HomeLayout>
      <div className="min-h-screen bg-gray-800 p-5 md:p-10 flex flex-col items-center">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        >
          {/* Image */}
          <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
            <img
              src={singleCourse?.avatar?.secure_url}
              alt={singleCourse?.courseName}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Info Section */}
          <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                {singleCourse?.courseName}
              </h1>

              {/* Price Section */}
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Course Price</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  ₹ {singleCourse?.coursePrice}
                </p>
              </div>

              {/* Course Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <FaClock className="text-indigo-500 text-lg" />
                  <p className="text-gray-700 font-medium">
                    Duration:{" "}
                    <span className="font-semibold">
                      {singleCourse?.courseDuration}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <FaCalendarAlt className="text-green-500 text-lg" />
                  <p className="text-gray-700 font-medium">
                    Start:{" "}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.startDate)}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <FaHourglassEnd className="text-red-500 text-lg" />
                  <p className="text-gray-700 font-medium">
                    End:{" "}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.endDate)}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <FaBook className="text-yellow-500 text-lg" />
                  <p className="text-gray-700 font-medium">
                    Validity:{""}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.courseValidity)}
                    </span>
                  </p>
                </div>
              </div>

              <p className="text-gray-600 text-base md:text-lg mb-4">
                {singleCourse?.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <button
                onClick={handleBuy}
                disabled={loading}
                className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition"
              >
                {loading ? "Processing..." : "Enroll Now"}
              </button>

              <button
                onClick={() => navigate(-1)}
                className="flex-1 py-3 border border-gray-300 bg-white text-gray-900 font-bold rounded-xl shadow hover:bg-gray-100 transition"
              >
                Go Back
              </button>
            </div>
          </div>
        </motion.div>

        {/* Features of Course */}
        <DescriptionPage />
      </div>
    </HomeLayout>
  );
}

export default CourseDesc;
