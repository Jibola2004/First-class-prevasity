import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/authContext";

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  
  if (loading) {
    return <div>Loading...</div>;
  }

  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Authenticated → allow access
  return <Outlet />;
}

export default ProtectedRoute;
