import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Menu.css";
import { AuthContext } from "../../context/auth/AuthContext";
import { CartContext } from "../../context/cart/CartContext";
import { useLogin } from "../../hooks/useLogin";

export default function Menu() {
  const { user } = useContext(AuthContext);
  const { totalItems, isOpen, setIsOpen } = useContext(CartContext);
  const { logout } = useLogin();

  return (
    <header className="menu">
      <Link to="/" className="menu-brand">
        <span className="menu-mark" aria-hidden="true">R</span>
        Relatos de Papel
      </Link>
      <nav className="menu-list" aria-label="Principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/home">Catálogo</NavLink>
        {user ? (
          <>
            <NavLink to="/profile">Mi perfil</NavLink>
            <button type="button" className="menu-link" onClick={logout}>Salir</button>
          </>
        ) : (
          <NavLink to="/login">Iniciar sesión</NavLink>
        )}
        <button
          type="button"
          className="menu-cart"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          Carrito <span className="menu-badge">{totalItems}</span>
        </button>
      </nav>
    </header>
  );
}
