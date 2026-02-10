import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function RequireAuth({ allowedRoles }) {
  const { isLoggedIn, role } = useSelector((state) => state.auth);

  // ole Based Check
  if (allowedRoles && allowedRoles.length > 0) {
    return isLoggedIn && allowedRoles.includes(role) ? (
      <Outlet />
    ) : isLoggedIn ? (
      <Navigate to="/denied-page" />
    ) : (
      <Navigate to="/login" />
    );
  }

  // Only Logged in Check
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" />;
}

export default RequireAuth;
