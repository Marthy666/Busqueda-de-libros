import { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__wrapper">
        <svg
          className="search-bar__icon"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path
            d="M16 16L21 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <input
          className="search-bar__input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por titulo, autor o palabra clave..."
          disabled={loading}
        />

        <button
          className="search-bar__btn"
          type="submit"
          disabled={loading || !query.trim()}
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      <p className="search-bar__examples">
        Ejemplo: Don Quijote de la Mange, Gabriel Garcia Marquez, ciencia ficcion
      </p>
    </form>
  );
}
