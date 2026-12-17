import { useContext } from "react";
import "./Profile.css";
import OrderItem from "../OrderItem/OrderItem";
import { AuthContext } from "../../context/auth/AuthContext";
import { useOrders } from "../../hooks/useOrders";
import { formatDate } from "../../utils/format";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const orders = useOrders(user.id, 5);

  return (
    <section className="profile">
      <h1>Mi perfil</h1>
      <div className="profile-card">
        <dl>
          <div><dt>Nombre</dt><dd>{user.name}</dd></div>
          <div><dt>Usuario</dt><dd>{user.username}</dd></div>
          <div><dt>Correo</dt><dd>{user.email}</dd></div>
          <div><dt>Dirección</dt><dd>{user.address}</dd></div>
          <div><dt>Cliente desde</dt><dd>{formatDate(user.memberSince)}</dd></div>
        </dl>
      </div>

      <h2>Últimos pedidos</h2>
      {orders.length === 0 ? (
        <p>Aún no has realizado ningún pedido.</p>
      ) : (
        <ul className="profile-orders">
          {orders.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </ul>
      )}
    </section>
  );
}
