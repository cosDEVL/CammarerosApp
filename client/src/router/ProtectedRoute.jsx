import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "../hooks/useAuth";

function ProtectedRoute() {
  
  const { authState } = useAuth();
  const location = useLocation();

  if (!authState.isAuth) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return (
    <Outlet />
  )
}

export default ProtectedRoute