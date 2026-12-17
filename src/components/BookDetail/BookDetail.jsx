import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import "./BookDetail.css";
import { CartContext } from "../../context/cart/CartContext";
import { useBook } from "../../hooks/useBook";
import { money } from "../../utils/format";

export default function BookDetail() {
  const { bookId } = useParams();
  const { book, loading, error } = useBook(bookId);
  const { items, addToCart } = useContext(CartContext);

  if (loading) return <p className="status-msg">Cargando libro...</p>;
  if (error || !book) {
    return (
      <p className="status-msg">
        {error || "Libro no encontrado"}. <Link to="/home">Volver al catálogo</Link>
      </p>
    );
  }

  const inCart = items.find((item) => item.book.id === book.id)?.quantity ?? 0;
  const soldOut = book.stock === 0;
  const maxReached = inCart >= book.stock;

  return (
    <article className="book-detail">
      <Link to="/home" className="book-detail-back">← Volver al catálogo</Link>
      <div className="book-detail-layout">
        <div className="book-detail-cover" style={{ background: book.cover }} aria-hidden="true">
          <span>{book.genre}</span>
        </div>
        <div className="book-detail-info">
          <p className="eyebrow">{book.genre}</p>
          <h1>{book.title}</h1>
          <p className="book-detail-author">{book.author}</p>
          <p>{book.description}</p>
          <dl className="book-detail-meta">
            <div><dt>Año</dt><dd>{book.year}</dd></div>
            <div><dt>Páginas</dt><dd>{book.pages}</dd></div>
            <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>
            <div><dt>Disponibilidad</dt><dd>{soldOut ? "Agotado" : `${book.stock} en stock`}</dd></div>
          </dl>
          <div className="book-detail-buy">
            <strong className="book-detail-price">{money.format(book.price)}</strong>
            <button type="button" className="btn" disabled={soldOut || maxReached}
              onClick={() => addToCart(book)}>
              {soldOut ? "Agotado" : maxReached ? "Máximo en carrito" : "Añadir al carrito"}
            </button>
          </div>
          {inCart > 0 && <p className="book-detail-note">Tienes {inCart} en el carrito.</p>}
        </div>
      </div>
    </article>
  );
}
