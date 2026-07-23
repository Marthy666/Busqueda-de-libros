import { useState, useCallback } from "react";
import {
  searchBooks,
  getBookDetails,
  getAuthorDetails,
  getSimilarBooks,
} from "../services/api";

export function useSearch() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookDetails, setBookDetails] = useState(null);
  const [authorName, setAuthorName] = useState("");
  const [similarBooks, setSimilarBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");

  const search = useCallback(async (query) => {
    if (!query.trim()) {
      setError("Por favor, ingresa un termino de busqueda.");
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);
    setSelectedBook(null);
    setBookDetails(null);
    setSimilarBooks([]);

    try {
      const results = await searchBooks(query);
      if (results.length === 0) {
        setError("No se encontraron libros. Intenta con otros terminos.");
      } else {
        setBooks(results);
      }
    } catch {
      setError("Hubo un error al buscar. Intenta de nuevo mas tarde.");
    } finally {
      setLoading(false);
    }
  }, []);

  const selectBook = useCallback(async (book) => {
    setSelectedBook(book);
    setDetailsLoading(true);
    setBookDetails(null);
    setAuthorName("");
    setSimilarBooks([]);

    try {
      const workKey = book.key;
      const details = await getBookDetails(workKey);
      setBookDetails(details);

      if (book.author_key && book.author_key.length > 0) {
        const author = await getAuthorDetails(book.author_key[0]);
        if (author && author.name) {
          setAuthorName(author.name);
        }
      }

      const subjects = details.subjects || book.subject || [];
      if (subjects.length > 0) {
        const similar = await getSimilarBooks(subjects);
        const filtered = similar.filter((s) => s.key !== book.key);
        setSimilarBooks(filtered.slice(0, 6));
      }
    } catch {
      setBookDetails({ error: true });
    } finally {
      setDetailsLoading(false);
    }
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedBook(null);
    setBookDetails(null);
    setSimilarBooks([]);
  }, []);

  return {
    books,
    selectedBook,
    bookDetails,
    authorName,
    similarBooks,
    loading,
    detailsLoading,
    error,
    search,
    selectBook,
    clearSelection,
  };
}
