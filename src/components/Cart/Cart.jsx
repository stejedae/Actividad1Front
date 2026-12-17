import { useContext } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";
import { CartContext } from "../../context/cart/CartContext";
import { money } from "../../utils/format";

// Panel lateral desplegable. Se abre desde el Menu y al añadir un libro.
export default function Cart() {
  const { items, removeFromCart, totalItems, totalPrice, isOpen, setIsOpen } = useContext(CartContext);

  return (
    <aside className={isOpen ? "cart is-open" : "cart"} aria-label="Carrito de compra" aria-hidden={!isOpen}>
      <div className="cart-head">
        <h2>Tu carrito ({totalItems})</h2>
        <button type="button" className="cart-close" onClick={() => setIsOpen(false)} aria-label="Cerrar carrito">×</button>
      </div>

      {items.length === 0 ? (
        <p className="cart-empty">Todavía no has añadido ningún libro.</p>
      ) : (
        <ul className="cart-list">
          {items.map(({ book, quantity }) => (
            <li key={book.id} className="cart-item">
              <span className="cart-swatch" style={{ background: book.cover }} aria-hidden="true" />
              <div className="cart-item-info">
                <Link to={`/books/${book.id}`} onClick={() => setIsOpen(false)}>{book.title}</Link>
                <span>{quantity} × {money.format(book.price)}</span>
              </div>
              <button type="button" className="cart-remove" onClick={() => removeFromCart(book.id)}>Quitar</button>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-foot">
        <p className="cart-total"><span>Total</span><strong>{money.format(totalPrice)}</strong></p>
        <Link to="/checkout" className={items.length === 0 ? "btn is-disabled" : "btn"}
          onClick={(e) => { if (items.length === 0) e.preventDefault(); else setIsOpen(false); }}>
          Proceder al checkout
        </Link>
      </div>
    </aside>
  );
}
