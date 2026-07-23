import { getCoverUrl } from "../services/api";
import BookPlaceholder from "./BookPlaceholder";
import FavoriteButton from "./FavoriteButton";
import ReadToggle from "./ReadToggle";

export default function BookCard({ book, onSelect, isFavorite, isRead, onToggleFavorite, onToggleRead }) {
  const coverUrl = getCoverUrl(book.cover_i);
  const title = book.title || "Sin titulo";
  const authors = book.author_name
    ? book.author_name.slice(0, 2).join(", ")
    : "Autor desconocido";
  const year = book.first_publish_year || "Año desconocido";
  const languages = book.language
    ? book.language.slice(0, 3).join(", ").toUpperCase()
    : "No disponible";

  return (
    <div className="book-card" onClick={() => onSelect(book)}>
      <div className="book-card__cover">
        {coverUrl ? (
          <img
            className="book-card__image"
            src={coverUrl}
            alt={`Portada de ${title}`}
            loading="lazy"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextElementSibling.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className="book-card__placeholder-fallback"
          style={{ display: coverUrl ? "none" : "flex" }}
        >
          <BookPlaceholder />
        </div>

        <div className="book-card__actions-top">
          {onToggleFavorite && (
            <FavoriteButton
              isFavorite={isFavorite}
              onToggle={(e) => { e.stopPropagation(); onToggleFavorite(book); }}
            />
          )}
          {onToggleRead && isFavorite && (
            <ReadToggle
              isRead={isRead}
              onToggle={(e) => { e.stopPropagation(); onToggleRead(book.key); }}
            />
          )}
        </div>
      </div>

      <div className="book-card__info">
        <h3 className="book-card__title">{title}</h3>
        <p className="book-card__author">{authors}</p>
        <p className="book-card__year">{year}</p>
        <p className="book-card__languages">Idiomas: {languages}</p>
        <button className="book-card__btn" onClick={(e) => {
          e.stopPropagation();
          onSelect(book);
        }}>
          Ver detalles
        </button>
      </div>
    </div>
  );
}
