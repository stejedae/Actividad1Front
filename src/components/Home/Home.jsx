import { useState, useMemo } from "react";
import "./Home.css";
import SearchBar from "../SearchBar/SearchBar";
import BookCard from "../BookCard/BookCard";
import { useBooks } from "../../hooks/useBooks";
import { genres } from "../../utils/mockBooks";

export default function Home() {
  const { books, loading } = useBooks();
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("Todos");

  // La búsqueda filtra únicamente por título
  const visibleBooks = useMemo(() => {
    const text = query.trim().toLowerCase();
    return books.filter(
      (book) =>
        (genre === "Todos" || book.genre === genre) &&
        (text === "" || book.title.toLowerCase().includes(text))
    );
  }, [books, query, genre]);

  return (
    <section className="home">
      <div className="home-head">
        <div>
          <p className="eyebrow">Catálogo</p>
          <h1>Encuentra tu próximo libro</h1>
        </div>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <div className="home-filters" role="group" aria-label="Filtrar por género">
        {genres.map((item) => (
          <button key={item} type="button"
            className={item === genre ? "chip is-active" : "chip"}
            onClick={() => setGenre(item)}>
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="status-msg">Cargando catálogo...</p>
      ) : visibleBooks.length === 0 ? (
        <p className="status-msg">No hay títulos que coincidan con la búsqueda.</p>
      ) : (
        <ul className="home-grid">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </ul>
      )}
    </section>
  );
}
