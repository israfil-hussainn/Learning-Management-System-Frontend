import LandingPage from "./LandingPage/NavbarLayout";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import HomePage from "./Pages/HomePage";
import Profile from "./Pages/User/Profile";
import Aboutus from "./Pages/Aboutus";
import Contactus from "./Pages/Contactus";
import PageNotFound from "./Pages/PageNotFound";
import CourseList from "./Pages/Course/CourseList";
import CourseDesc from "./Pages/Course/CourseDesc";
import CourseCreate from "./Pages/Course/CourseCreate";
import RequireAuth from "./Components/Auth/RequireAuth";
import RedirectIfLoggedIn from "./Components/Auth/RedirectIfLoggedIn";
import Denied from "./Pages/Denied";
import AdminDash from "./Pages/Dashboard/AdminDash";
import ChangeEmail from "./Pages/User/ChangeEmail";
import ForgotPassword from "./Pages/User/ForgotPassword";
import ResetPassword from "./Pages/User/ResetPassword";
import VerifyEmail from "./Pages/User/VerifyEmail";
import OfficialSignup from "./Pages/Dashboard/OfficialSignup";
import PaymentSuccess from "./Pages/Payment/PaymentSuccess";
import PaymentFailed from "./Pages/Payment/PaymentFailed";
import MyCourse from "./Pages/Course/MyCourse";
import UpdateCourse from "./Pages/Course/UpdateCourse";
import StudyPage from "./Pages/Course/StudyPage";
import AddLectres from "./Pages/Course/AddLectures";
import LecturesAllInfo from "./Pages/Course/LecturesAllInfo";
import LectureUpdate from "./Pages/Course/updateLectures";
import ViewLecture from "./Pages/Course/ViewLecture";
import PostDoubt from "./Pages/Doubt/PostDoubt";
import UserSearch from "./Pages/Dashboard/UserSearch";
import { Route, Routes } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact-us" element={<Contactus />} />
        <Route path="/about-us" element={<Aboutus />} />

        <Route path="/verify-email/:token" element={<VerifyEmail />} />

        <Route element={<RedirectIfLoggedIn />}>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />        
        <Route path="/forget-password" element={<ForgotPassword />} />
        <Route path="/reset-password-verification/:token" element={<ResetPassword />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/home/profile" element={<Profile/>}/>
          <Route path="/home/courses" element={<CourseList />} />
          <Route path="/home/profile/change-email" element={<ChangeEmail/>}/>
          <Route path="/home/courses/description/:id" element={<CourseDesc />} />
          <Route path="/home/payment-success" element={<PaymentSuccess/>}/>
          <Route path="/home/payment-failed" element={<PaymentFailed/>}/>
          <Route path="/home/study" element={<MyCourse/>}/>
          <Route path="/denied-page" element={<Denied />} />    
          <Route path="/home/courses/view/:courseId" element={<StudyPage/>}/>
          <Route path="/home/courses/view/:courseId/:subjectId" element={<LecturesAllInfo />} />
          <Route path="/home/courses/:courseId/:subjectId/lecture/:lectureId" element={<ViewLecture/>} />
          <Route path="/home/post-doubt-and-solution" element={<PostDoubt/>}/>
        </Route>

        <Route element={<RequireAuth allowedRoles={["Admin"]} />}>
          <Route path="/home/admin/create-course" element={<CourseCreate />} />
          <Route path="/home/admin/update-course/:courseId" element={<UpdateCourse/>}/>
          <Route path="/home/admin/dashboard" element={<AdminDash/>}/>
          <Route path="/home/admin/official-signup" element={<OfficialSignup/>}/>
          <Route path="/home/admin/user-search" element={<UserSearch/>}/>
          <Route path="/home/courses/view/:courseId/:subjectId/add-lecture" element={<AddLectres/>}/>
          <Route path="/home/courses/view/:courseId/:subjectId/:lectureId/update-lecture" element={<LectureUpdate />}/>
        </Route>

        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
