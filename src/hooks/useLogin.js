import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth/AuthContext";
import { mockUsers } from "../utils/mockUsers";

// Custom hook: encapsula la autenticación simulada (estado de carga, errores, login y logout).
export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const login = async (username, password) => {
    setIsLoading(true);
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Usuario y contraseña son obligatorios");
      setIsLoading(false);
      return { success: false };
    }

    // Simula la petición HTTP al back-end
    await new Promise((resolve) => setTimeout(resolve, 800));

    const found = mockUsers.find((u) => u.username === username && u.password === password);
    setIsLoading(false);

    if (!found) {
      setError("Credenciales incorrectas");
      return { success: false };
    }
    // Nunca se guarda la contraseña en el estado global
    const safeUser = { ...found };
    delete safeUser.password;
    setUser(safeUser);
    return { success: true };
  };

  const logout = () => {
    // Se navega primero y se limpia la sesión después: así la ruta privada no redirige a /login
    navigate("/");
    setTimeout(() => setUser(null), 100);
  };

  return { login, logout, isLoading, error, clearError: () => setError("") };
}
