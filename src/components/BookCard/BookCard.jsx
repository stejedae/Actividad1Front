import { Link } from "react-router-dom";
import "./BookCard.css";
import { money } from "../../utils/format";

// Solo enlaza al detalle: añadir al carrito se hace desde la ficha del libro.
export default function BookCard({ book }) {
  const soldOut = book.stock === 0;
  return (
    <li className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link">
        <div className="book-cover">
          <img src={book.cover} alt={`Portada de ${book.title}`} loading="lazy" />
          <span>{book.genre}</span>
        </div>
        <div className="book-card-body">
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <div className="book-card-foot">
            <strong>{money.format(book.price)}</strong>
            {soldOut && <span className="badge-soldout">Agotado</span>}
          </div>
        </div>
      </Link>
    </li>
  );
}
