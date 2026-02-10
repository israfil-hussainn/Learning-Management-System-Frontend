import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function RedirectIfLoggedIn() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  // If already logged in, redirect to /home
  return isLoggedIn ? <Navigate to="/home" replace /> : <Outlet />;
}

export default RedirectIfLoggedIn;
