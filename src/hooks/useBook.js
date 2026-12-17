import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

// Carga el detalle de un libro por id (simulado).
// "loading" se deriva: mientras el resultado guardado no corresponda al id pedido, se está cargando.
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
