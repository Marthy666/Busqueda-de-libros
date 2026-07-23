import BookCard from "./BookCard";

export default function BookGrid({ books, onSelectBook, isFavorite, isRead, onToggleFavorite, onToggleRead }) {
  return (
    <section className="book-grid">
      <div className="book-grid__container">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onSelect={onSelectBook}
            isFavorite={isFavorite ? isFavorite(book.key) : false}
            isRead={isRead ? isRead(book.key) : false}
            onToggleFavorite={onToggleFavorite}
            onToggleRead={onToggleRead}
          />
        ))}
      </div>
    </section>
  );
}
