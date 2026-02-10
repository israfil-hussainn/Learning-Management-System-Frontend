import { useDispatch, useSelector } from "react-redux";
import HomeLayout from "../../Layouts/HomeLayout";
import { GetUserCourse, getAllCourses } from "../../Redux/Slices/CourseSlice";
import { useEffect } from "react";
import CourseCard from "../../Components/CourseCard";
import BookImg from "../../assets/Images/books.png";
import { useNavigate } from "react-router-dom";

function MyCourse() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux State
  const { courseData, courses } = useSelector((state) => state.course);
  const role = useSelector((state) => state?.auth?.role);

  // Final course list based on role
  const finalCourses = role === "Admin" ? courseData : courses;
  const hasCourse = courses?.length > 0;

  // Fetch courses on mount
  useEffect(() => {
    if (role === "Admin") {
      dispatch(getAllCourses());
    } else {
      dispatch(GetUserCourse());
    }
  }, [dispatch, role]);

  return (
    <HomeLayout>
      {/* Back Button */}

      {hasCourse ? (
        // -------------------- Course List --------------------
        <div className="bg-gray-700 h-screen">
          <div className=" p-8 md:p-12 flex flex-wrap justify-center gap-8">
          {finalCourses?.map((course) => (
            <CourseCard key={course._id} data={course} />
          ))}
        </div>
        </div>
      ) : (
        // -------------------- Empty State --------------------
        <div className="w-full flex flex-col items-center justify-center text-center bg-gradient-to-b from-gray-600 to-white shadow-inner p-6 bg-gray-600">
          {/* Illustration */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="No courses"
            className="w-28 h-28 mb-2 animate-bounce mt-10"
          />

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
            {role === "Admin"
              ? "No Courses Available"
              : "No Purchased Courses Yet"}
          </h1>

          {/* Subtext */}
          <p className="text-gray-600 mb-6 max-w-md leading-relaxed">
            {role === "Admin"
              ? "Start creating and publishing new courses to share knowledge with your students."
              : "Browse our wide collection of courses and kickstart your learning journey today!"}
          </p>

          {/* CTA */}
          {role !== "Admin" && (
            <button
              onClick={() => navigate("/home/courses")}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
            >
              Browse Courses
            </button>
          )}

          {/* Decorative Illustration */}
          <img
            src={BookImg}
            className="scale-130 w-48 mt-12 opacity-90 hover:scale-140 transition-transform duration-500"
          />
        </div>
      )}
    </HomeLayout>
  );
}

export default MyCourse;
