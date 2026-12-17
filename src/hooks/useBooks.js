import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

// Custom hook: carga el catálogo (simulado) y devuelve estado de carga y error.
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Simula la petición GET /api/v1/books
    const timer = setTimeout(() => {
      setBooks(mockBooks);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return { books, loading, error, setError };
}
