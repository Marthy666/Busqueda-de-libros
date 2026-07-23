import { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookGrid from "./components/BookGrid";
import BookDetail from "./components/BookDetail";
import SimilarBooks from "./components/SimilarBooks";
import FavoritesSection from "./components/FavoritesSection";
import { useSearch } from "./hooks/useSearch";
import { useFavorites } from "./hooks/useFavorites";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("search");

  const {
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
  } = useSearch();

  const {
    favorites,
    isFavorite,
    isRead,
    toggleFavorite,
    toggleRead,
    favoriteCount,
  } = useFavorites();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "search") {
      clearSelection();
    }
  };

  const handleSelectFromFavorites = (book) => {
    setActiveTab("search");
    selectBook(book);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <svg className="app-header__logo" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4C4 2.89543 4.89543 2 6 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V4Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 2V22" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 6H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 10H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 14H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <h1 className="app-header__title">Biblioteca Virtual</h1>
          </div>

          <nav className="app-tabs">
            <button
              className={`app-tabs__btn ${activeTab === "search" ? "app-tabs__btn--active" : ""}`}
              onClick={() => handleTabChange("search")}
            >
              Busqueda
            </button>
            <button
              className={`app-tabs__btn ${activeTab === "favorites" ? "app-tabs__btn--active" : ""}`}
              onClick={() => handleTabChange("favorites")}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill={activeTab === "favorites" ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              Favoritos
              {favoriteCount > 0 && (
                <span className="app-tabs__badge">{favoriteCount}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {activeTab === "search" && (
          <>
            {!selectedBook && (
              <SearchBar onSearch={search} loading={loading} />
            )}

            {error && (
              <div className="app-message app-message--error">
                {error}
              </div>
            )}

            {selectedBook && !detailsLoading && bookDetails && (
              <BookDetail
                book={selectedBook}
                details={bookDetails}
                authorName={authorName}
                onBack={clearSelection}
                isFavorite={isFavorite(selectedBook.key)}
                isRead={isRead(selectedBook.key)}
                onToggleFavorite={toggleFavorite}
                onToggleRead={toggleRead}
              />
            )}

            {selectedBook && detailsLoading && (
              <div className="app-loading">
                <div className="app-loading__spinner"></div>
                <p>Cargando detalles del libro...</p>
              </div>
            )}

            {!selectedBook && books.length > 0 && !loading && (
              <BookGrid
                books={books}
                onSelectBook={selectBook}
                isFavorite={isFavorite}
                isRead={isRead}
                onToggleFavorite={toggleFavorite}
                onToggleRead={toggleRead}
              />
            )}

            {!selectedBook && similarBooks.length > 0 && (
              <SimilarBooks books={similarBooks} onSelectBook={selectBook} />
            )}

            {loading && (
              <div className="app-loading">
                <div className="app-loading__spinner"></div>
                <p>Buscando libros...</p>
              </div>
            )}

            {!selectedBook && books.length === 0 && !loading && !error && (
              <div className="app-welcome">
                <div className="app-welcome__content">
                  <svg className="app-welcome__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4C4 2.89543 4.89543 2 6 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V4Z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M8 2V22" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M12 7H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M12 11H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <h2>Descubre tu proxima lectura</h2>
                  <p>Busca por titulo, autor o palabra clave para comenzar tu aventura literaria.</p>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "favorites" && (
          <FavoritesSection
            favorites={favorites}
            isFavorite={isFavorite}
            isRead={isRead}
            onToggleFavorite={toggleFavorite}
            onToggleRead={toggleRead}
            onSelectBook={handleSelectFromFavorites}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Biblioteca Virtual &mdash; Datos proporcionados por Open Library</p>
      </footer>
    </div>
  );
}
