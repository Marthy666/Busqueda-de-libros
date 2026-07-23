import BookCard from "./BookCard";

export default function SimilarBooks({ books, onSelectBook }) {
  if (!books || books.length === 0) return null;

  return (
    <section className="similar-books">
      <h2 className="similar-books__title">Libros similares</h2>
      <div className="similar-books__grid">
        {books.map((book) => (
          <BookCard key={book.key} book={book} onSelect={onSelectBook} />
        ))}
      </div>
    </section>
  );
}
