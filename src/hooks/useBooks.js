import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

// Custom hook: carga simulada del catálogo.
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Simula GET /api/v1/books
    const timer = setTimeout(() => {
      setBooks(mockBooks);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return { books, loading, error, setError };
}
