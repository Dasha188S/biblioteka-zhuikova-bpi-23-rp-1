/*
  Open Library: поиск книг и карточка произведения. Ключ не нужен.
  Повтор того же адреса берётся из cache, новый запрос не уходит.
*/

const SEARCH_URL = "https://openlibrary.org/search.json";
const EDITIONS_URL = "https://openlibrary.org/search/editions.json";
const WORK_URL = "https://openlibrary.org";
const COVER_URL = "https://covers.openlibrary.org/b/id/";

const LANG_CODE = {
  rus: "rus",
  eng: "eng",
  fra: "fre",
  ger: "ger",
  spa: "spa",
};

const RU_FEATURED =
  "достоевский OR толстой OR булгаков OR чехов OR пушкин OR гоголь OR тургенев";

const RU_QUERY = {
  "": RU_FEATURED,
  "subject:fiction": RU_FEATURED,
  dostoevsky: "достоевский",
  tolstoy: "толстой",
  "harry potter": "гарри поттер",
  "jane austen": "джейн остин",
  "stephen king": "стив\u0435н кинг",
};

const QUERY_ALIASES = {
  "мара и морок": "Mara i Morok",
  мара: "Mara i Morok",
  "твое сердце будет разбито": "It Ends With Us",
  "твоё сердце будет разбито": "It Ends With Us",
  "это заканчивается нами": "It Ends With Us",
  "богатый папа бедный папа": "Rich Dad Poor Dad",
  "богатый папа": "Rich Dad Poor Dad",
  "тело помнит все": "The Body Keeps the Score",
  "тело помнит всё": "The Body Keeps the Score",
  "ван дер колк": "The Body Keeps the Score",
  "гордость и предубеждение": "Pride and Prejudice",
  остин: "Pride and Prejudice",
  остен: "Pride and Prejudice",
  "jamais plus": "It Ends With Us",
  "romper el círculo": "It Ends With Us",
  "romper el circulo": "It Ends With Us",
  "nur noch ein einziges mal": "It Ends With Us",
  "orgueil et préjugés": "Pride and Prejudice",
  "orgueil et prejuges": "Pride and Prejudice",
  "stolz und vorurteil": "Pride and Prejudice",
  "orgullo y prejuicio": "Pride and Prejudice",
  "père riche, père pauvre": "Rich Dad Poor Dad",
  "pere riche pere pauvre": "Rich Dad Poor Dad",
  "reicher vater, armer vater": "Rich Dad Poor Dad",
  "padre rico, padre pobre": "Rich Dad Poor Dad",
  "le corps n'oublie rien": "The Body Keeps the Score",
  "le corps noublie rien": "The Body Keeps the Score",
  "verkörperter schrecken": "The Body Keeps the Score",
  "el cuerpo lleva la cuenta": "The Body Keeps the Score",
  "hunger games": "The Hunger Games",
  "die tribute von panem": "The Hunger Games",
  "los juegos del hambre": "The Hunger Games",
  fascination: "Twilight Meyer",
  "bis(s) zum morgengrauen": "Twilight Meyer",
  crepúsculo: "Twilight Meyer",
  crepusculo: "Twilight Meyer",
};

const EXTRA_BOOKS = [
  {
    id: "/works/OL18147687W",
    title: "Тело помнит всё",
    authors: "Бессел ван дер Колк",
    year: 2014,
    coverId: 8315367,
    pages: 464,
    editions: 1,
    languages: ["eng"],
    subjects: ["психология"],
    searchKeys: ["тело помнит все", "тело помнит всё", "ван дер колк"],
  },
  {
    id: "/works/OL66554W",
    title: "Гордость и предубеждение",
    authors: "Джейн Остин",
    year: 1813,
    coverId: 14348537,
    pages: null,
    editions: 1,
    languages: ["eng"],
    subjects: ["роман"],
    searchKeys: ["гордость и предубеждение", "остин", "остен"],
  },
  {
    id: "/works/local-princess-ardena",
    title: "Игры королей. Принцесса Ардена",
    authors: "Софи Анри",
    year: 2026,
    coverId: null,
    pages: 672,
    editions: 1,
    languages: ["rus"],
    subjects: ["фэнтези", "любовный роман"],
    description:
      "Романтическое фэнтези Софи Анри. В Open Library этой книги пока нет, поэтому карточка добавлена в подборку приложения.",
    local: true,
    searchKeys: ["принцесса ардена", "игры королей", "софи анри", "ардена"],
  },
];

const CONTEMPORARY_QUERIES = [
  "The Body Keeps the Score Bessel van der Kolk",
  "Pride and Prejudice Jane Austen",
  "Mara i Morok",
  "It Ends With Us Colleen Hoover",
  "Rich Dad Poor Dad Kiyosaki",
  "Atomic Habits James Clear",
  "The Hunger Games Suzanne Collins",
  "Twilight Stephenie Meyer",
  "Fourth Wing Rebecca Yarros",
  "A Court of Thorns and Roses",
  "The Midnight Library Matt Haig",
  "Normal People Sally Rooney",
  "Project Hail Mary Andy Weir",
  "The Seven Husbands of Evelyn Hugo",
  "Where the Crawdads Sing",
  "Ugly Love Colleen Hoover",
  "Verity Colleen Hoover",
  "1984 George Orwell",
  "Dune Frank Herbert",
];

const HIDDEN_WORKS = ["/works/OL965042W"];
const HIDDEN_TITLES = ["истребитель закона"];

const cache = new Map();

async function readJson(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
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

function hasCyrillic(text) {
  const letters = (text || "").replace(/[^A-Za-zА-Яа-яЁёІіЇїЄє]/g, "");
  if (!letters) {
    return false;
  }
  const cyrillic = (letters.match(/[\u0400-\u04FF]/g) || []).length;
  return cyrillic / letters.length >= 0.5;
}

function workId(raw) {
  const key = Array.isArray(raw) ? raw[0] : raw;
  if (!key) {
    return "";
  }
  const value = String(key);
  if (value.indexOf("/works/") === 0) {
    return value;
  }
  if (value.indexOf("OL") === 0) {
    return "/works/" + value;
  }
  return "";
}

export function coverUrl(coverId, size) {
  const sources = coverSources(coverId, size);
  return sources[0] || "";
}

export function coverSources(coverId, size) {
  if (!asCover(coverId)) {
    return [];
  }
  const kind = size === "L" ? "L" : "M";
  const original = COVER_URL + coverId + "-" + kind + ".jpg";
  const width = kind === "L" ? "480" : "240";
  return [
    "https://wsrv.nl/?url=" + encodeURIComponent(original) + "&w=" + width,
    original + "?default=false",
  ];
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

function normalizeEdition(doc) {
  const years = asList(doc.publish_year).filter((year) => typeof year === "number");
  const authors = asList(doc.author_name).map((name) => String(name)).filter(Boolean);
  return {
    id: workId(doc.work_key),
    title: String(doc.title || "Без названия"),
    authors: authors.join(", "),
    year: years.length > 0 ? years[0] : null,
    coverId: asCover(doc.cover_i),
    pages: asYear(doc.number_of_pages),
    editions: 0,
    languages: asList(doc.language).map((code) => String(code)),
    subjects: [],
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

function localizeQuery(query, language) {
  const key = query.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(QUERY_ALIASES, key)) {
    return QUERY_ALIASES[key];
  }
  if (language !== "rus") {
    return query;
  }
  if (Object.prototype.hasOwnProperty.call(RU_QUERY, key)) {
    return RU_QUERY[key];
  }
  return query.trim() || RU_FEATURED;
}

function matchesLanguage(book, language) {
  if (!language) {
    return true;
  }
  if (language === "rus") {
    return hasCyrillic(book.title);
  }
  if (language === "eng") {
    return !hasCyrillic(book.title);
  }
  const code = LANG_CODE[language] || language;
  return book.languages.indexOf(code) !== -1 || !hasCyrillic(book.title);
}

function inYearRange(book, filters) {
  if (filters.yearFrom === null && filters.yearTo === null) {
    return true;
  }
  if (book.year === null) {
    return false;
  }
  if (filters.yearFrom !== null && book.year < filters.yearFrom) {
    return false;
  }
  if (filters.yearTo !== null && book.year > filters.yearTo) {
    return false;
  }
  return true;
}

function isHidden(book) {
  if (HIDDEN_WORKS.indexOf(book.id) !== -1) {
    return true;
  }
  const title = (book.title || "").trim().toLowerCase();
  return HIDDEN_TITLES.indexOf(title) !== -1;
}

function uniqueBooks(list) {
  const seen = new Set();
  const result = [];
  list.forEach((book) => {
    if (!book.id || seen.has(book.id) || isHidden(book)) {
      return;
    }
    seen.add(book.id);
    result.push(book);
  });
  return result;
}

async function searchWorks(query, filters, limit) {
  const params = new URLSearchParams();
  let q = query.trim();
  if (filters.yearFrom !== null || filters.yearTo !== null) {
    const from = filters.yearFrom === null ? 1 : filters.yearFrom;
    const to = filters.yearTo === null ? 2026 : filters.yearTo;
    q += " first_publish_year:[" + from + " TO " + to + "]";
  }
  params.set("q", q);
  params.set("limit", String(limit));
  params.set(
    "fields",
    "key,title,author_name,first_publish_year,cover_i,language,edition_count,number_of_pages_median,subject"
  );
  const code = LANG_CODE[filters.language] || filters.language;
  if (code) {
    params.set("language", code);
  }
  if (filters.sort) {
    params.set("sort", filters.sort);
  }
  const data = await readJson(SEARCH_URL + "?" + params.toString());
  const docs = asList(data.docs)
    .map(normalizeBook)
    .filter((book) => book.id.indexOf("/works/") === 0);
  return {
    total: typeof data.numFound === "number" ? data.numFound : docs.length,
    books: docs,
  };
}

async function searchEditions(query, language) {
  const code = LANG_CODE[language] || language;
  const params = new URLSearchParams();
  params.set("q", query.trim());
  params.set("language", code);
  params.set("limit", "40");
  params.set(
    "fields",
    "key,title,author_name,cover_i,language,work_key,publish_year,number_of_pages"
  );
  const data = await readJson(EDITIONS_URL + "?" + params.toString());
  return asList(data.docs)
    .map(normalizeEdition)
    .filter((book) => book.id.indexOf("/works/") === 0);
}

async function loadContemporary(filters) {
  const yearFilters = {
    language: "",
    yearFrom: filters.yearFrom,
    yearTo: filters.yearTo,
    sort: "",
  };
  const packs = await Promise.all(
    CONTEMPORARY_QUERIES.map((title) => searchWorks(title, yearFilters, 3))
  );
  const picked = [];
  packs.forEach((pack) => {
    const withCover = pack.books.find((book) => book.coverId);
    const book = withCover || pack.books[0];
    if (book) {
      picked.push(book);
    }
  });
  return uniqueBooks(picked).filter((book) => inYearRange(book, filters));
}

function matchingExtras(query, featured, filters) {
  const key = query.trim().toLowerCase().replace(/\s+/g, " ");
  return EXTRA_BOOKS.filter((book) => {
    if (!matchesLanguage(book, filters.language) || !inYearRange(book, filters)) {
      return false;
    }
    if (featured) {
      return true;
    }
    if (!key) {
      return false;
    }
    const hay = (book.title + " " + book.authors).toLowerCase();
    if (hay.indexOf(key) !== -1) {
      return true;
    }
    return (book.searchKeys || []).some(
      (item) => key.indexOf(item) !== -1 || (item.indexOf(key) !== -1 && key.length >= 5)
    );
  });
}

export async function searchBooks(query, filters) {
  const language = filters.language;
  const q = localizeQuery(query, language);
  const featured = q === "subject:fiction" || q === RU_FEATURED;
  const extras = matchingExtras(query, featured, filters);
  const works = await searchWorks(q, filters, 100);
  let books = uniqueBooks(
    works.books.filter((book) => matchesLanguage(book, language) && inYearRange(book, filters))
  );

  if (language && books.length < 40) {
    const editions = await searchEditions(q, language);
    books = uniqueBooks(books.concat(editions)).filter(
      (book) => matchesLanguage(book, language) && inYearRange(book, filters)
    );
  }

  if (language === "rus") {
    books.sort((left, right) => {
      const editions = (right.editions || 0) - (left.editions || 0);
      if (editions !== 0) {
        return editions;
      }
      return (right.coverId ? 1 : 0) - (left.coverId ? 1 : 0);
    });
  }

  if (featured) {
    const modern = await loadContemporary(filters);
    books = uniqueBooks(extras.concat(modern).concat(books));
  } else {
    books = uniqueBooks(extras.concat(books));
  }

  return {
    total: language ? books.length : works.total,
    books: books,
  };
}

export async function loadWork(book) {
  if (book.local || (book.id && book.id.indexOf("/works/local-") === 0)) {
    return {
      ...book,
      description: book.description || "",
      subjects: book.subjects || [],
    };
  }
  const data = await readJson(WORK_URL + book.id + ".json");
  const extraSubjects = asList(data.subjects).slice(0, 10).map((item) => String(item));
  const subjects = extraSubjects.length > 0 ? extraSubjects : book.subjects;
  return {
    ...book,
    description: descriptionOf(data),
    subjects: subjects,
  };
}
