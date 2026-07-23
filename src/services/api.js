const BASE_URL = "https://openlibrary.org";
const SEARCH_URL = `${BASE_URL}/search.json`;
const COVERS_URL = "https://covers.openlibrary.org/b/id";

export async function searchBooks(query, limit = 12) {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
    fields: "key,title,author_name,first_publish_year,cover_i,language,subject,isbn",
  });

  const response = await fetch(`${SEARCH_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Error al buscar libros");
  }

  const data = await response.json();
  return data.docs || [];
}

export async function getBookDetails(workKey) {
  const response = await fetch(`${BASE_URL}${workKey}.json`);
  if (!response.ok) {
    throw new Error("Error al obtener detalles del libro");
  }
  return response.json();
}

export async function getAuthorDetails(authorKey) {
  const response = await fetch(`${BASE_URL}${authorKey}.json`);
  if (!response.ok) {
    return null;
  }
  return response.json();
}

export function getCoverUrl(coverId, size = "M") {
  if (!coverId) return null;
  return `${COVERS_URL}/${coverId}-${size}.jpg`;
}

export function getSpanishTitle(book) {
  if (!book.title) return "Sin titulo";

  if (book.title_ar && book.title_ar.length > 0) {
    return book.title_ar;
  }

  if (book.title_suggest && /[aeiou]/i.test(book.title_suggest)) {
    return book.title_suggest;
  }

  return book.title || "Sin titulo";
}

export async function getSimilarBooks(subjects) {
  if (!subjects || subjects.length === 0) return [];

  const subjectQuery = subjects.slice(0, 3).join("|");
  const params = new URLSearchParams({
    q: `subject:${subjectQuery}`,
    limit: "6",
    fields: "key,title,author_name,first_publish_year,cover_i",
  });

  const response = await fetch(`${SEARCH_URL}?${params.toString()}`);
  if (!response.ok) return [];

  const data = await response.json();
  return data.docs || [];
}
