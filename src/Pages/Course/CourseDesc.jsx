import { useNavigate, useParams } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { useDispatch, useSelector } from "react-redux";
import { getCourseById } from "../../Redux/Slices/CourseSlice";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { createOrder, verifyPayment } from "../../Redux/Slices/RazorpaySlice";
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

  function getDurationParts(start, validity) {
    if (!start || !validity) return null;

    const from = new Date(start);
    const to = new Date(validity);

    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
      return null;
    }

    let totalMonths =
      (to.getFullYear() - from.getFullYear()) * 12 +
      (to.getMonth() - from.getMonth());

    if (to.getDate() < from.getDate()) totalMonths -= 1;

    if (totalMonths <= 0) return null;

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const parts = [];
    if (years > 0) parts.push(`${years} year${years > 1 ? "s" : ""}`);
    if (months > 0) parts.push(`${months} month${months > 1 ? "s" : ""}`);

    return {
      text: parts.join(" ") || `${totalMonths} months`,
      totalMonths,
    };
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
      <div className="min-h-screen  dark:bg-slate-950 px-4 py-6 md:px-10 md:py-10 flex flex-col items-center course-desc-main">
        <div className="w-full max-w-5xl mb-1 flex items-center justify-between gap-3 mt-3">
          <button
            onClick={() => navigate(-1)}
            className="relative z-50 inline-flex items-center px-4  bg-white border rounded-xl"
          >
            Go back
          </button>
          <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Course details
          </div>
        </div>

        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl  dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col border border-slate-200/70 dark:border-slate-800 course-desc-card"
        >
          {/* Image */}
          <div className="w-full h-56 sm:h-64 md:h-72 overflow-hidden relative">
            {singleCourse?.avatar?.secure_url ? (
              <img
                src={singleCourse.avatar.secure_url}
                alt={singleCourse?.courseName}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 course-desc-image"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  No preview available
                </p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
            <span className="absolute left-4 bottom-4 inline-flex items-center rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
              Preview
            </span>
          </div>

          {/* Info Section */}
          <div className="w-full p-6 md:p-10 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-100 dark:text-slate-100 mb-4 course-desc-title">
                {singleCourse?.courseName}
              </h1>

              {/* Price Section */}
              <div className="mb-6 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-800 dark:bg-slate-900/40 p-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-100 dark:text-slate-400 mb-1 course-desc-label">
                  Course Price
                </p>
                <div className="flex items-end justify-between gap-3">
                  <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 course-desc-price">
                    ₹ {singleCourse?.coursePrice}
                  </p>
                  <span className="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-200 ring-1 ring-indigo-200 dark:ring-indigo-500/30">
                    One-time
                  </span>
                </div>
              </div>

              {/* Description */}
              {singleCourse?.description && (
                <div className="mb-6 rounded-2xl border border-slate-200/70 dark:border-slate-800 dark:bg-slate-900/40 p-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-slate-100 dark:text-slate-400">
                    About this course
                  </p>
                  <p className="mt-2 text-slate-300 dark:text-slate-200 text-base md:text-lg whitespace-pre-line leading-relaxed">
                    {singleCourse.description}
                  </p>
                </div>
              )}

              {/* Course Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-3 p-3  dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition course-desc-detail">
                  <FaClock className="text-indigo-500 text-lg" />
                  <p className="text-gray-200 dark:text-slate-200 font-medium">
                    Duration:{" "}
                    {(() => {
                      const duration = getDurationParts(
                        singleCourse?.startDate,
                        singleCourse?.courseValidity
                      );

                      if (!duration) {
                        return (
                          <span className="font-bold text-red-600">Not Specified</span>
                        );
                      }

                      return (
                        <>
                          <span className="font-semibold">{duration.text}</span>
                          <span className="ml-2 inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 text-sm font-extrabold text-indigo-700 dark:text-indigo-200 ring-1 ring-indigo-200 dark:ring-indigo-500/30">
                            {duration.totalMonths} months
                          </span>
                        </>
                      );
                    })()}
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition course-desc-detail">
                  <FaCalendarAlt className="text-green-500 text-lg" />
                  <p className="text-gray-200 dark:text-slate-200 font-medium">
                    Start:{" "}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.startDate)}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition">
                  <FaHourglassEnd className="text-red-500 text-lg" />
                  <p className="text-gray-200 dark:text-slate-200 font-medium">
                    End:{" "}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.endDate)}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3  dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition">
                  <FaBook className="text-yellow-500 text-lg" />
                  <p className="text-gray-200 dark:text-slate-200 font-medium">
                    Validity:{" "}
                    <span className="font-semibold">
                      {formatDate(singleCourse?.courseValidity)}
                    </span>
                  </p>
                </div>
              </div>

              {/* Assigned Teachers */}
              {Array.isArray(singleCourse?.instructors) &&
                singleCourse.instructors.length > 0 && (
                  <div className="mb-6">
                    <p className="text-sm text-gray-100 dark:text-slate-400 mb-2 course-desc-label">Teachers</p>
                    <div className="flex flex-wrap gap-3">
                      {singleCourse.instructors.map((teacher) => (
                        <div
                          key={teacher?._id}
                          className="flex items-center gap-3 px-3 py-2  dark:bg-slate-900/40 rounded-2xl border border-slate-200/70 dark:border-slate-800 course-desc-teacher"
                        >
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                            {teacher?.avatar?.secure_url ? (
                              <img
                                src={teacher?.avatar?.secure_url}
                                alt={teacher?.name || "Teacher"}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="font-bold text-gray-800 dark:text-slate-200">
                                {(teacher?.name || "T")[0]}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-100 dark:text-slate-100 course-desc-teacher-name">
                              {teacher?.name}
                            </p>
                            <p className="text-sm text-gray-300 dark:text-slate-100 course-desc-teacher-subject">
                              {teacher?.teacherSubjects}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}


              {Array.isArray(singleCourse?.learningOutcomes) &&
                singleCourse.learningOutcomes.length > 0 && (
                  <div className="mb-6">
                    <p className="text-sm text-gray-100 dark:text-slate-400 mb-2 course-desc-label font-bold">What you&apos;ll learn</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-200 dark:text-slate-200 course-desc-list">
                      {singleCourse.learningOutcomes.map((item, idx) => (
                        <li key={idx} className="course-desc-list-item">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {Array.isArray(singleCourse?.courseIncludes) &&
                singleCourse.courseIncludes.length > 0 && (
                  <div className="mb-6">
                    <p className="text-sm text-gray-100 font-bold dark:text-slate-400 mb-2 course-desc-label">This course includes</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-200 dark:text-slate-200 course-desc-list">
                      {singleCourse.courseIncludes.map((item, idx) => (
                        <li key={idx} className="course-desc-list-item">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handleBuy}
                disabled={loading}
                className="flex-1 py-3 bg-gradient-to-r from-indigo-800 to-violet-800 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/15 hover:from-indigo-500 hover:to-violet-500 transition course-desc-enroll-btn"
              >
                {loading ? "Processing..." : "Enroll Now"}
              </button>

              <button
                onClick={() => navigate(-1)}
                className="flex-1 py-3 border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-bold rounded-xl shadow-sm hover:bg-white dark:hover:bg-slate-800 transition course-desc-back-btn"
              >
                Go Back
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </HomeLayout>
  );
}

export default CourseDesc;
