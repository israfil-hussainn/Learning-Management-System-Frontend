import { useDispatch, useSelector } from "react-redux";
import { getAllCourses } from "../../Redux/Slices/CourseSlice";
import { useEffect } from "react";

import CourseCard from "../../Components/CourseCard";
import HomeLayout from "../../Layouts/HomeLayout";

function CourseList() {
  const dispatch = useDispatch();

  // Redux state -> courseSlice se aa raha hai
  const { courseData } = useSelector((state) => state.course);

  // -------------------- Fetch Courses on Mount --------------------
 
  useEffect(() => {
    dispatch(getAllCourses());
  }, [dispatch]);

  return (
    <HomeLayout>
      <div className="h-screen bg-gray-700">
        <div className="mb-10 flex flex-wrap justify-center gap-10 p-10 pt-20 rounded-3xl">
        {/* -------------------- Show Courses -------------------- */}
        {courseData && courseData.length > 0 ? (
          courseData.map((elements) => (
            <CourseCard key={elements._id} data={elements} />
          ))
        ) : (
          // -------------------- Empty State --------------------
          <div className="flex flex-col items-center justify-center text-center py-20">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076509.png" // placeholder icon
              alt="No Courses"
              className="w-40 h-40 mb-5 opacity-80"
            />
            <h2 className="text-2xl font-bold text-gray-700">
              No Courses Available
            </h2>
            <p className="text-gray-400 mt-2">
              Please check back later or contact support.
            </p>
          </div>
        )}
      </div>
      </div>
    </HomeLayout>
  );
}

export default CourseList;
