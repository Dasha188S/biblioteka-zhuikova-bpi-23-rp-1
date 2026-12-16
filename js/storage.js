/*
  Личная полка. После обновления страницы список читается снова.
*/

const SHELF_KEY = "biblioteka.shelf";
const STATUSES = ["want", "reading", "done"];

function isBook(item) {
  return item !== null &&
    typeof item === "object" &&
    typeof item.id === "string" &&
    item.id.indexOf("/works/") === 0 &&
    typeof item.title === "string" &&
    item.title.trim() !== "" &&
    typeof item.authors === "string" &&
    (item.year === null || typeof item.year === "number") &&
    (item.coverId === null || typeof item.coverId === "number") &&
    (item.pages === null || typeof item.pages === "number") &&
    STATUSES.includes(item.status) &&
    typeof item.addedAt === "number";
}

export function loadShelf() {
  try {
    const raw = localStorage.getItem(SHELF_KEY);
    if (raw === null) {
      return { books: [], warning: "" };
    }
    const data = JSON.parse(raw);
    if (!Array.isArray(data) || !data.every(isBook)) {
      throw new Error("Неверная полка");
    }
    return { books: data, warning: "" };
  } catch (error) {
    console.warn(error);
    return {
      books: [],
      warning: "Полка в хранилище повреждена. Открыт пустой список.",
    };
  }
}

export function saveShelf(books) {
  localStorage.setItem(SHELF_KEY, JSON.stringify(books));
}

export function toShelfItem(book, status) {
  return {
    id: book.id,
    title: book.title,
    authors: book.authors,
    year: book.year,
    coverId: book.coverId,
    pages: book.pages,
    status: STATUSES.includes(status) ? status : "want",
    addedAt: Date.now(),
  };
}
