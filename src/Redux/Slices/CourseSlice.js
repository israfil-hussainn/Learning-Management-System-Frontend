import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import axiosInstance from "../../Helpers/axiosInstance";

const safeSetJson = (key, value) => {
  try {
    const json = JSON.stringify(value);
    if (json === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, json);
    }
  } catch {
    // ignore storage errors
  }
};

// -------------------- Initial State --------------------
const initialState = {
  courseData: [],
  subjects: [],
  TeacherData: [],
  singleCourse: null,
  data: (() => {
    try {
      const raw = localStorage.getItem("data");
      if (!raw || raw === "undefined" || raw === "null") return {};
      return JSON.parse(raw);
    } catch {
      return {};
    }
  })(),
};

// -------------------- Get All Courses --------------------
export const getAllCourses = createAsyncThunk(
  "/course/get",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = axiosInstance.get("/courses/viewCourse", {
        params: params && typeof params === "object" ? params : {},
      });
      toast.promise(response, {
        loading: "Loading Courses Data...",
      });
      const res = await response;
      return res.data.courses; // list of all courses
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to load courses";
      toast.error(message);
      return rejectWithValue(error?.response?.data || { message });
    }
  }
);

// -------------------- Get Course By ID --------------------
export const getCourseById = createAsyncThunk("/course/getById", async (id) => {
  try {
    const response = axiosInstance.post(`/courses/viewCourse/${id}`);
    toast.promise(response, {
      loading: "Loading Course Description...",
      error: "Failed to Fetch This Course",
    });
    return (await response).data.course; // single course details
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
});

// -------------------- Create New Course --------------------
export const createCourse = createAsyncThunk(
  "/course/createCourse",
  async (data, { rejectWithValue }) => {
    try {
      const response = axiosInstance.post("/courses/createCourse", data);

      toast.promise(response, {
        loading: "Creating new course...",
        success: "Course created successfully 🚀",
        error: "Failed to create course ❌",
      });

      return (await response).data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// -------------------- Update Courses --------------------
export const updateCourse = createAsyncThunk(
  "course/updateCourse",
  async ({ courseId, data }, { rejectWithValue }) => {
    try {
     const promise = axiosInstance.put(`/courses/updateCourse/${courseId}`, data);

toast.promise(promise, {
  loading: "Updating this course...",
  success: "Course Updated successfully 🚀",
  error: "Failed to Update course",
});

const response = await promise;
return response.data.data; 

    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

// -------------------- Get User's Courses --------------------
export const GetUserCourse = createAsyncThunk(
  "/course/userCourse",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/courses/userCourse");

      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message);
      return rejectWithValue(error.response.data);
    }
  }
);

// -------------------- Delete Course --------------------
export const deleteCourse = createAsyncThunk(
  "course/deleteCourse",
  async (courseId, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(
        `/courses/deleteCourse/${courseId}`
      );
      toast.success(res.data.message || "Course deleted successfully");
      return courseId; 
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong");
      return rejectWithValue(error.response.data);
    }
  }
);

// -----------------Fetch all Study Info---------------
export const fetchCourseSubjects = createAsyncThunk(
  "/course/getDetails",
  async (courseId, {rejectWithValue}) => {
    try {
      const response = await axiosInstance.post(`/courses/${courseId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data)
    }
  }
);

// --------------- Add Lectures Pdfs In Courses --------------
export const AddLecturesInfo = createAsyncThunk(
  "/course/addLectures",
  async ({ courseId, subjectId, data }, { rejectWithValue }) => {
    try {
      const promise = axiosInstance.post(
        `courses/viewCourse/${courseId}/${subjectId}/add-lecture`,
        data
      );
      toast.promise(promise, {
        loading: "Adding your Material...",
        success: "Material Uploaded successfully 🚀",
        error: "Failed to Upload Material",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// -------------- Update Lectures Pdfs In Courses -----------
export const UpdateLecturesInfo = createAsyncThunk(
  "/course/updateLectures",
  async ({courseId, subjectId,lectureId,data}, { rejectWithValue }) => {
    try {
      const promise = axiosInstance.put(
        `courses/viewCourse/${courseId}/${subjectId}/${lectureId}/update-lecture`,
        data
      );
      toast.promise(promise, {
        loading: "Updating your Material...",
        success: "Material Updated successfully 🚀",
        error: "Failed to Update Material",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// --------------Delete Lectures Pdfs In Courses -----------
export const DeleteLectureInfo = createAsyncThunk(
  "courses/subject/lecture",
  async ({ courseId, subjectId, lectureId }, { rejectWithValue }) => {
    try {
      // ✅ create promise for axios delete
      const promise = axiosInstance.delete(
        `courses/viewCourse/${courseId}/${subjectId}/${lectureId}/delete-lecture`
      );

      // ✅ show toast for loading / success / error
      toast.promise(promise, {
        loading: "Deleting Lecture Info...",
        success: "Lecture Deleted Successfully 🚀",
        error: "Failed to Delete Lecture",
      });

      // ✅ wait for axios response
      const response = await promise;

      return { courseId, subjectId, lectureId }; // pass back IDs to slice
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Something went wrong" });
    }
  }
);

// -------------------- Add Subjects ----------------
export const AddSubjects = createAsyncThunk(
  "/courses/addSubjects",
  async ({data,courseId},{rejectWithValue})=>{
    try {
      const promise = axiosInstance.post(
        `courses/viewCourse/${courseId}/add-subject`,
        data
      );
      toast.promise(promise, {
        loading: "Adding Subject",
        success: "Subject Added Successfully 🚀",
        error: "Subject Adding Failed",
      });
      const response = await promise;
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
)
// -----------------Update Subjects ----------------
export const UpdateSubjects = createAsyncThunk(
  "/courses/updateSubjects",
  async ({ data, courseId, subjectId }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/courses/viewCourse/${courseId}/${subjectId}/update-subject`,
        data
      );

      toast.success("Subject Updated Successfully 🚀");

      return response.data; // return updated subject data
    } catch (error) {
      toast.error("Subject Updation Failed");
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);


// -----------------Delete Subjects ----------------
export const DeleteSubject = createAsyncThunk(
  "/courses/deleteSubjects",
  async({courseId, subjectId}, {rejectWithValue}) => {
    try {
      const promise = axiosInstance.delete(
        `courses/viewCourse/${courseId}/${subjectId}/delete-subject`
      );
      toast.promise(promise, {
        loading: "Deleting subject...",
        success: "Subject Deleted Successfully 🚀",
        error: "Failed to delete subject",
      });
      const response = await promise;
      return { courseId, subjectId };
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ----------------Find Teachers----------------
export const GetTeacherDetails = createAsyncThunk(
  "/users/GetTeacherDetails",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("user/getTeacher");
      return response.data.data.teacherCount;
    } catch (error) {
      return rejectWithValue(error?.response?.data || { message: "Error" });
    }
  }
);

// ------------------ Course Slice -----------------
const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // When all courses are fetched successfully
      .addCase(getAllCourses.fulfilled, (state, action) => {
        if (action?.payload) {
          state.courseData = [...action.payload];
        }
      })
      // When a single course is fetched successfully
      .addCase(getCourseById.fulfilled, (state, action) => {
        if (action?.payload) {
          state.singleCourse = action.payload || {};
        }
      })
      //For create course
      .addCase(createCourse.fulfilled, (state, action) => {
        const course = action.payload.data;
        localStorage.setItem("course", JSON.stringify(course));
        state.newCourse = course;
        state.loading = false;
      })
      //For update course
      .addCase(updateCourse.fulfilled, (state, action) => {
        const updatedCourse = action.payload;
        safeSetJson("data", updatedCourse);
        state.course = updatedCourse;
      })
      //For Fetch All course related
      .addCase(fetchCourseSubjects.fulfilled, (state, action) => {
        state.subjects = action.payload.subjects;
        state.courseName = action.payload.courseName;
        state.lecturesInfo = action.payload.lecturesInfo;
      })
      // When user-specific courses are fetched
      .addCase(GetUserCourse.fulfilled, (state, action) => {
        const userCourse = action.payload.courses;
        safeSetJson("data", userCourse); // save in localStorage
        state.courses = userCourse;
      })
      // When a course is deleted successfully
      .addCase(deleteCourse.fulfilled, (state, action) => {
        const deletedId = action.payload; // backend se courseId return karwao
        if (Array.isArray(state.courseData)) {
          state.courseData = state.courseData.filter(
            (course) => course._id !== deletedId
          );
        }
        if (Array.isArray(state.courses)) {
          state.courses = state.courses.filter(
            (course) => course._id !== deletedId
          );
        }
      })
      //For Add Lectures in Subjects
      .addCase(AddLecturesInfo.fulfilled, (state, action) => {
        const AllInfo = action.payload;
        safeSetJson("data", AllInfo);
        state.newLectureItem = AllInfo;
      })
      //For Update Lectures in Subjects
      .addCase(UpdateLecturesInfo.fulfilled, (state, action) => {
        const updateInfo = action.payload;
        safeSetJson("data", updateInfo);
        state.updatedLecture = updateInfo;
      })
      //For delete lectures in Subjects
      .addCase(DeleteLectureInfo.fulfilled, (state, action) => {
        const { lectureId } = action.payload;
        state.lecturesInfo = state.lecturesInfo.map((subject) => ({
          ...subject,
          lectures: subject.lectures.filter(
            (lecture) => lecture._id !== lectureId
          ),
        }));
      })
      //For Add Subjects
      .addCase(AddSubjects.fulfilled, (state, action) => {
        const AddSub = action.payload;
        safeSetJson("data", AddSub);
        state.newSubject = AddSub;
      })
      //For Update Subject
       .addCase(UpdateSubjects.fulfilled, (state, action) => {
      // find and update the subject in state
      const updatedSubject = action.payload;
      const index = state.subjects.findIndex(
        (sub) => sub._id === updatedSubject._id
      );
      if (index !== -1) {
        state.subjects[index] = updatedSubject;
      }
    })
    //delete subject
    .addCase(DeleteSubject.fulfilled, (state, action) => {
      const DelSub = action.payload;
      localStorage.setItem("deleteSubject", JSON.stringify(DelSub));
      state.deleteSubject = DelSub;
    })
    //for Teaher details
    .addCase(GetTeacherDetails.fulfilled, (state, action) => {
            if (action.payload) {
              state.TeacherData = action.payload;
            }
          })

      
  },
});

export default courseSlice.reducer;
