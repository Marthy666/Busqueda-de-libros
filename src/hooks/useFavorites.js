import { useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "biblioteca_favoritos";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (bookKey) => favorites.some((f) => f.key === bookKey),
    [favorites]
  );

  const isRead = useCallback(
    (bookKey) => {
      const fav = favorites.find((f) => f.key === bookKey);
      return fav ? fav.read : false;
    },
    [favorites]
  );

  const addFavorite = useCallback((book) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.key === book.key)) return prev;
      return [
        ...prev,
        {
          key: book.key,
          title: book.title || "Sin titulo",
          author_name: book.author_name || [],
          first_publish_year: book.first_publish_year,
          cover_i: book.cover_i,
          language: book.language || [],
          subject: book.subject || [],
          read: false,
          addedAt: Date.now(),
        },
      ];
    });
  }, []);

  const removeFavorite = useCallback((bookKey) => {
    setFavorites((prev) => prev.filter((f) => f.key !== bookKey));
  }, []);

  const toggleFavorite = useCallback(
    (book) => {
      if (isFavorite(book.key)) {
        removeFavorite(book.key);
      } else {
        addFavorite(book);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const toggleRead = useCallback((bookKey) => {
    setFavorites((prev) =>
      prev.map((f) =>
        f.key === bookKey ? { ...f, read: !f.read } : f
      )
    );
  }, []);

  return {
    favorites,
    isFavorite,
    isRead,
    toggleFavorite,
    toggleRead,
    favoriteCount: favorites.length,
  };
}
