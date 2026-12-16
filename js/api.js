/*
  Open Library: поиск книг и карточка произведения. Ключ не нужен.
  Повтор того же адреса берётся из cache, новый запрос не уходит.
*/

const SEARCH_URL = "https://openlibrary.org/search.json";
const WORK_URL = "https://openlibrary.org";
const COVER_URL = "https://covers.openlibrary.org/b/id/";

const cache = new Map();

async function readJson(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Сервер ответил с кодом " + response.status);
  }
  const data = await response.json();
  cache.set(url, data);
  return data;
}

function asList(value) {
  return Array.isArray(value) ? value : [];
}

function asYear(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function asCover(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

export function coverUrl(coverId, size) {
  if (!asCover(coverId)) {
    return "";
  }
  const kind = size === "L" ? "L" : "M";
  return COVER_URL + coverId + "-" + kind + ".jpg?default=false";
}

export function normalizeBook(doc) {
  const authors = asList(doc.author_name).map((name) => String(name)).filter(Boolean);
  return {
    id: String(doc.key || ""),
    title: String(doc.title || "Без названия"),
    authors: authors.join(", "),
    year: asYear(doc.first_publish_year),
    coverId: asCover(doc.cover_i),
    pages: asYear(doc.number_of_pages_median),
    editions: typeof doc.edition_count === "number" ? doc.edition_count : 0,
    languages: asList(doc.language).map((code) => String(code)),
    subjects: asList(doc.subject).slice(0, 8).map((item) => String(item)),
  };
}

function descriptionOf(work) {
  const raw = work && work.description;
  if (typeof raw === "string") {
    return raw.trim();
  }
  if (raw && typeof raw === "object" && typeof raw.value === "string") {
    return raw.value.trim();
  }
  return "";
}

export async function searchBooks(query, filters) {
  const params = new URLSearchParams();
  let q = query.trim();
  if (filters.yearFrom !== null || filters.yearTo !== null) {
    const from = filters.yearFrom === null ? 1 : filters.yearFrom;
    const to = filters.yearTo === null ? 2026 : filters.yearTo;
    q += " first_publish_year:[" + from + " TO " + to + "]";
  }
  params.set("q", q);
  params.set("limit", "16");
  params.set(
    "fields",
    "key,title,author_name,first_publish_year,cover_i,language,edition_count,number_of_pages_median,subject"
  );
  if (filters.language) {
    params.set("language", filters.language);
  }
  if (filters.sort) {
    params.set("sort", filters.sort);
  }
  const data = await readJson(SEARCH_URL + "?" + params.toString());
  const docs = asList(data.docs).map(normalizeBook).filter((book) => book.id.indexOf("/works/") === 0);
  return {
    total: typeof data.numFound === "number" ? data.numFound : docs.length,
    books: docs,
  };
}

export async function loadWork(book) {
  const data = await readJson(WORK_URL + book.id + ".json");
  const extraSubjects = asList(data.subjects).slice(0, 10).map((item) => String(item));
  const subjects = extraSubjects.length > 0 ? extraSubjects : book.subjects;
  return {
    ...book,
    description: descriptionOf(data),
    subjects: subjects,
  };
}
