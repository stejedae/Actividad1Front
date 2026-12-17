import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";
import { AuthContext } from "../../context/auth/AuthContext";
import { CartContext } from "../../context/cart/CartContext";
import { money } from "../../utils/format";

export default function Checkout() {
  const { user } = useContext(AuthContext);
  const { items, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  function handlePay() {
    // Orden pedido por el enunciado: alerta, vaciar carrito y redirigir a la principal
    window.alert("¡Pedido realizado con éxito! Gracias por tu compra.");
    clearCart();
    navigate("/home");
  }

  if (items.length === 0) {
    return (
      <section className="status-msg">
        <h1>Tu carrito está vacío</h1>
        <p>Añade algún libro desde su ficha para poder pagar.</p>
        <p><Link to="/home">Ir al catálogo</Link></p>
      </section>
    );
  }

  return (
    <section className="checkout">
      <h1>Resumen del pedido</h1>
      <p>Comprando como <strong>{user.name}</strong>. Envío a: {user.address}</p>

      <table className="checkout-table">
        <thead>
          <tr><th>Libro</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr>
        </thead>
        <tbody>
          {items.map(({ book, quantity }) => (
            <tr key={book.id}>
              <td>{book.title}<small>{book.author}</small></td>
              <td>{quantity}</td>
              <td>{money.format(book.price)}</td>
              <td>{money.format(book.price * quantity)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan="3">Total</td><td>{money.format(totalPrice)}</td></tr>
        </tfoot>
      </table>

      <div className="checkout-actions">
        <Link to="/home" className="btn btn-ghost">Seguir comprando</Link>
        <button type="button" className="btn" onClick={handlePay}>Pagar {money.format(totalPrice)}</button>
      </div>
    </section>
  );
}
