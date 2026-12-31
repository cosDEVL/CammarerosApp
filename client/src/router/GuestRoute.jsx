import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "../hooks/useAuth"

function GuestRoute() {

  const { authState } = useAuth();
  const location = useLocation();

  if (authState.isAuth) {
    const redirectTo = location.state?.from?.pathname || '/profile';
    return <Navigate to={redirectTo} replace />
  }

  return (
    <Outlet />
  )
}

export default GuestRoute