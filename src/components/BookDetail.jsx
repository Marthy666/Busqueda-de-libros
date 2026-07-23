import { getCoverUrl } from "../services/api";
import BookPlaceholder from "./BookPlaceholder";
import FavoriteButton from "./FavoriteButton";
import ReadToggle from "./ReadToggle";

export default function BookDetail({ book, details, authorName, onBack, isFavorite, isRead, onToggleFavorite, onToggleRead }) {
  if (!book) return null;

  const coverUrl = getCoverUrl(book.cover_i, "L");
  const title = book.title || "Sin titulo";
  const authors = book.author_name
    ? book.author_name.join(", ")
    : authorName || "Autor desconocido";
  const year = book.first_publish_year || "Año desconocido";
  const languages = book.language
    ? book.language.slice(0, 5).join(", ").toUpperCase()
    : "No disponible";
  const subjects = details?.subjects || book.subject || [];
  const genre = subjects.length > 0 ? subjects.slice(0, 5).join(", ") : "Genero no disponible";

  return (
    <section className="book-detail">
      <div className="book-detail__top-bar">
        <button className="book-detail__back" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Volver a resultados
        </button>

        <div className="book-detail__actions">
          <FavoriteButton
            isFavorite={isFavorite}
            onToggle={() => onToggleFavorite(book)}
          />
          {isFavorite && (
            <ReadToggle
              isRead={isRead}
              onToggle={() => onToggleRead(book.key)}
            />
          )}
        </div>
      </div>

      <div className="book-detail__card">
        <div className="book-detail__cover">
          {coverUrl ? (
            <img
              className="book-detail__image"
              src={coverUrl}
              alt={`Portada de ${title}`}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextElementSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="book-detail__placeholder-fallback"
            style={{ display: coverUrl ? "none" : "flex" }}
          >
            <BookPlaceholder size="large" />
          </div>
        </div>

        <div className="book-detail__info">
          <h2 className="book-detail__title">{title}</h2>
          <p className="book-detail__author">{authors}</p>
          <div className="book-detail__meta">
            <span className="book-detail__year">Publicado: {year}</span>
            <span className="book-detail__languages">Idiomas: {languages}</span>
          </div>
          <div className="book-detail__genre">
            <strong>Genero principal:</strong> {genre}
          </div>

          {details?.description && (
            <div className="book-detail__description">
              <strong>Descripcion:</strong>
              <p>
                {typeof details.description === "string"
                  ? details.description.slice(0, 500)
                  : typeof details.description === "object" && details.description.value
                    ? details.description.value.slice(0, 500)
                    : "Sin descripcion disponible"}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
