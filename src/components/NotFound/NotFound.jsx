import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="status-msg">
      <h1>404</h1>
      <p>Esta página no existe.</p>
      <p><Link to="/home">Volver al catálogo</Link></p>
    </section>
  );
}
