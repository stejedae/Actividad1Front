import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/auth/AuthContext";

export default function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) {
    // Guardamos la ruta pedida para volver a ella después del login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}
