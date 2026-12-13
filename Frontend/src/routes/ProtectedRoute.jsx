import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isAdmin } from "../utils/helpers";
import Loader from "../components/Loader";

// Only logged-in users can enter. adminOnly restricts to Admin role.
export default function ProtectedRoute({ adminOnly = false }) {
  const { isAuthenticated, booting, user } = useAuth();
  const location = useLocation();

  if (booting) return <Loader fullScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  if (adminOnly && !isAdmin(user)) return <Navigate to="/" replace />;
  return <Outlet />;
}
