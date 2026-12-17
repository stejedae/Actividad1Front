import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

// Carga simulada del detalle de un libro.
// loading se deduce: mientras el resultado guardado no sea del id pedido, sigue cargando.
export function useBook(bookId) {
  const [result, setResult] = useState({ id: null, book: null, error: "" });

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockBooks.find((b) => b.id === Number(bookId));
      setResult({
        id: bookId,
        book: found ?? null,
        error: found ? "" : "Libro no encontrado",
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [bookId]);

  const loading = result.id !== bookId;
  return {
    book: loading ? null : result.book,
    loading,
    error: loading ? "" : result.error,
  };
}
