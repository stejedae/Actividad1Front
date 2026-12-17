import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

// Carga el detalle de un libro por id (simulado).
export function useBook(bookId) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      const found = mockBooks.find((b) => b.id === Number(bookId));
      if (found) {
        setBook(found);
      } else {
        setBook(null);
        setError("Libro no encontrado");
      }
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [bookId]);

  return { book, loading, error };
}
