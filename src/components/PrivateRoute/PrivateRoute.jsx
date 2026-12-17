import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/auth/AuthContext";

export default function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) {
    // Se guarda la ruta pedida para volver a ella tras iniciar sesión
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}
