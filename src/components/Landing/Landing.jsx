import { Link } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  return (
    <section className="landing">
      <div className="landing-copy">
        <p className="eyebrow">Librería · ahora también en línea</p>
        <h1>Relatos de Papel, donde cada libro encuentra a su lector.</h1>
        <p className="landing-lead">
          Novela, ensayo, ciencia ficción y clásicos. Busca por título, descubre
          el catálogo y recíbelo en casa sin perder la esencia de la librería de siempre.
        </p>
        <div className="landing-actions">
          <Link to="/home" className="btn">Explorar el catálogo</Link>
          <Link to="/login" className="btn btn-ghost">Iniciar sesión</Link>
        </div>
      </div>
      <ul className="landing-points">
        <li><strong>+20 títulos</strong><span>Clásicos y novedades siempre disponibles.</span></li>
        <li><strong>Compra sencilla</strong><span>Carrito siempre a mano y pago en un paso.</span></li>
        <li><strong>Tu historial</strong><span>Consulta tus últimos pedidos desde tu perfil.</span></li>
      </ul>
    </section>
  );
}
