import BookCard from "./BookCard";

export default function FavoritesSection({ favorites, isFavorite, isRead, onToggleFavorite, onToggleRead, onSelectBook }) {
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <svg className="favorites-empty__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <h2>Sin favoritos aun</h2>
        <p>Busca libros y agrega tus favoritos haciendo clic en el corazon.</p>
      </div>
    );
  }

  const readBooks = favorites.filter((f) => f.read);
  const unreadBooks = favorites.filter((f) => !f.read);

  return (
    <div className="favorites-section">
      <div className="favorites-section__header">
        <h2 className="favorites-section__title">Mis Favoritos</h2>
        <span className="favorites-section__count">{favorites.length} {favorites.length === 1 ? "libro" : "libros"}</span>
      </div>

      {unreadBooks.length > 0 && (
        <div className="favorites-section__group">
          <h3 className="favorites-section__subtitle">Por leer ({unreadBooks.length})</h3>
          <div className="book-grid__container">
            {unreadBooks.map((book) => (
              <BookCard
                key={book.key}
                book={book}
                onSelect={onSelectBook}
                isFavorite={isFavorite(book.key)}
                isRead={isRead(book.key)}
                onToggleFavorite={onToggleFavorite}
                onToggleRead={onToggleRead}
              />
            ))}
          </div>
        </div>
      )}

      {readBooks.length > 0 && (
        <div className="favorites-section__group">
          <h3 className="favorites-section__subtitle">Leidos ({readBooks.length})</h3>
          <div className="book-grid__container">
            {readBooks.map((book) => (
              <BookCard
                key={book.key}
                book={book}
                onSelect={onSelectBook}
                isFavorite={isFavorite(book.key)}
                isRead={isRead(book.key)}
                onToggleFavorite={onToggleFavorite}
                onToggleRead={onToggleRead}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
