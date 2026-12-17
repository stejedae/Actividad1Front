import { useState, useEffect } from "react";
import { mockBooks } from "../utils/mockBooks";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(mockBooks);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return { books, loading, error, setError };
}
