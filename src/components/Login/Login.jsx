import { useState, useContext } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { AuthContext } from "../../context/auth/AuthContext";
import { useLogin } from "../../hooks/useLogin";

export default function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useLogin();

  // Si ya hay sesión, se redirige al perfil (o a la ruta que se intentaba abrir)
  if (user) {
    return <Navigate to={location.state?.from || "/profile"} replace />;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    if (error) clearError();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = {};
    if (!formData.username.trim()) errors.username = "El usuario es obligatorio";
    if (!formData.password.trim()) errors.password = "La contraseña es obligatoria";
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    const result = await login(formData.username, formData.password);
    if (result.success) {
      // Tras iniciar sesión correctamente se redirige a la vista de perfil
      navigate(location.state?.from || "/profile", { replace: true });
    }
  }

  return (
    <section className="login">
      <div className="login-card">
        <h1>Iniciar sesión</h1>
        <p>Accede a tu cuenta de Relatos de Papel.</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {error && <div className="login-error" role="alert">{error}</div>}

          <label htmlFor="username">Usuario</label>
          <input id="username" name="username" type="text" value={formData.username}
            onChange={handleChange} disabled={isLoading} placeholder="Tu usuario"
            className={fieldErrors.username ? "invalid" : ""} />
          {fieldErrors.username && <span className="field-error">{fieldErrors.username}</span>}

          <label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" value={formData.password}
            onChange={handleChange} disabled={isLoading} placeholder="Tu contraseña"
            className={fieldErrors.password ? "invalid" : ""} />
          {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}

          <button type="submit" className="btn" disabled={isLoading}>
            {isLoading ? "Comprobando..." : "Entrar"}
          </button>
        </form>

        <div className="login-demo">
          <h2>Credenciales de prueba</h2>
          <p><strong>lector</strong> / 123456</p>
          <p><strong>biblio</strong> / password123</p>
        </div>
      </div>
    </section>
  );
}
