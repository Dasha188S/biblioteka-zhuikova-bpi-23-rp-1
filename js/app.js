/*
  Библиотека. Жуйкова Дарья Михайловна, БПИ-23-РП-1.
  Поиск книг, карточка издания и личная полка в localStorage.
*/

import { loadWork, searchBooks } from "./api.js?v=7";
import { loadShelf, saveShelf, toShelfItem } from "./storage.js?v=7";
import {
  renderCatalog,
  renderChips,
  renderDetail,
  renderShelf,
  setShelfCount,
  showMessage,
} from "./ui.js?v=7";

const FEATURED_QUERY = "subject:fiction";
const CHIPS = [
  { label: "Достоевский", query: "Dostoevsky" },
  { label: "Гарри Поттер", query: "Harry Potter" },
  { label: "Мара и Морок", query: "Mara i Morok" },
  { label: "Остин", query: "Pride and Prejudice" },
  { label: "Тело помнит всё", query: "The Body Keeps the Score" },
  { label: "Ардена", query: "Принцесса Ардена" },
  { label: "Хоовер", query: "Colleen Hoover" },
  { label: "Кийосаки", query: "Rich Dad Poor Dad" },
  { label: "Голодные игры", query: "The Hunger Games" },
  { label: "Сумерки", query: "Twilight Meyer" },
];

const messages = document.querySelector("#messages");
const catalogView = document.querySelector("#catalog-view");
const detailView = document.querySelector("#detail-view");
const shelfView = document.querySelector("#shelf-view");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search");
const languageSelect = document.querySelector("#language");
const yearFromInput = document.querySelector("#year-from");
const yearToInput = document.querySelector("#year-to");
const sortSelect = document.querySelector("#sort");
const catalogRoot = document.querySelector("#catalog");
const catalogMeta = document.querySelector("#catalog-meta");
const chipsRoot = document.querySelector("#chips");
const detailRoot = document.querySelector("#detail");
const shelfRoot = document.querySelector("#shelf");
const shelfCount = document.querySelector("#shelf-count");
const shelfSearch = document.querySelector("#shelf-search");
const shelfStatus = document.querySelector("#shelf-status");
const shelfSort = document.querySelector("#shelf-sort");
const tabs = document.querySelectorAll("[data-view]");
const backCatalog = document.querySelector("#back-catalog");

let shelf = [];
let found = [];
let currentWork = null;
let searchTimer = 0;
let requestId = 0;
let lastQueryLabel = "подборка";

function errorText(error) {
  if (error instanceof TypeError) {
    return "Нет соединения с сервером.";
  }
  return error.message;
}

function bookById(id, list) {
  return list.find((book) => book.id === id);
}

function parseYear(input) {
  const raw = input.value.trim();
  if (raw === "") {
    return { ok: true, value: null };
  }
  if (!/^\d{4}$/.test(raw)) {
    return { ok: false, value: null };
  }
  const year = Number(raw);
  if (year < 1000 || year > 2026) {
    return { ok: false, value: null };
  }
  return { ok: true, value: year };
}

function readFilters() {
  const from = parseYear(yearFromInput);
  const to = parseYear(yearToInput);
  if (!from.ok || !to.ok) {
    return { error: "Год укажите четырьмя цифрами, от 1000 до 2026." };
  }
  if (from.value !== null && to.value !== null && from.value > to.value) {
    return { error: "Год «от» не может быть больше года «до»." };
  }
  return {
    error: "",
    filters: {
      language: languageSelect.value,
      yearFrom: from.value,
      yearTo: to.value,
      sort: sortSelect.value,
    },
  };
}

function visibleShelf() {
  const query = shelfSearch.value.trim().toLowerCase();
  const status = shelfStatus.value;
  const items = shelf.filter((book) => {
    const text = (book.title + " " + book.authors).toLowerCase();
    const byQuery = query.length === 0 || text.includes(query);
    const byStatus = status === "" || book.status === status;
    return byQuery && byStatus;
  });
  items.sort((left, right) => {
    const mode = shelfSort.value;
    if (mode === "title") {
      return left.title.localeCompare(right.title, "ru");
    }
    if (mode === "year") {
      return (right.year || 0) - (left.year || 0);
    }
    if (mode === "status") {
      return left.status.localeCompare(right.status, "en");
    }
    return right.addedAt - left.addedAt;
  });
  return items;
}

function paintShelf() {
  setShelfCount(shelfCount, shelf.length);
  const emptyText = shelf.length === 0
    ? "На полке пока пусто. Откройте каталог и нажмите «На полку»."
    : "На полке нет книг по этому фильтру.";
  renderShelf(shelfRoot, visibleShelf(), emptyText);
}

function remember() {
  try {
    saveShelf(shelf);
    paintShelf();
    return true;
  } catch (error) {
    console.error(error);
    showMessage(messages, "Не удалось сохранить полку. На странице она есть, но пропадёт после обновления.", "error");
    paintShelf();
    return false;
  }
}

function showView(name) {
  catalogView.hidden = name !== "catalog";
  detailView.hidden = name !== "detail";
  shelfView.hidden = name !== "shelf";
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === name);
  });
}

async function applySearch(query, fromChip) {
  const trimmed = query.trim();
  if (trimmed.length === 1) {
    showMessage(messages, "Для поиска введите хотя бы 2 символа.", "error");
    return;
  }

  const parsed = readFilters();
  if (parsed.error) {
    showMessage(messages, parsed.error, "error");
    return;
  }

  const current = ++requestId;
  const label = trimmed || "художественная литература";
  lastQueryLabel = fromChip || label;
  const filters = { ...parsed.filters };
  if (!trimmed && !filters.sort && filters.language !== "rus") {
    filters.sort = "editions";
  }
  showMessage(messages, "Загрузка...", "info");
  catalogMeta.textContent = "";
  try {
    const result = await searchBooks(trimmed || FEATURED_QUERY, filters);
    if (current !== requestId) {
      return;
    }
    found = result.books;
    renderCatalog(catalogRoot, found, "Книги не найдены");
    catalogMeta.textContent = found.length === 0
      ? ""
      : "Показано " + found.length + " из " + result.total + " · запрос: " + lastQueryLabel;
    showMessage(
      messages,
      found.length === 0 ? "Книги не найдены. Измените запрос или фильтры." : "Найдено изданий: " + result.total + ".",
      found.length === 0 ? "error" : "ok"
    );
  } catch (error) {
    if (current !== requestId) {
      return;
    }
    showMessage(messages, "Не удалось выполнить поиск. " + errorText(error) + " Повторите запрос.", "error");
  }
}

async function openBook(book) {
  showMessage(messages, "Загрузка...", "info");
  try {
    const work = await loadWork(book);
    currentWork = work;
    renderDetail(detailRoot, work, bookById(work.id, shelf));
    showView("detail");
    showMessage(messages, "Карточка: " + work.title + ".", "ok");
  } catch (error) {
    currentWork = book;
    renderDetail(detailRoot, { ...book, description: "" }, bookById(book.id, shelf));
    showView("detail");
    showMessage(messages, "Карточка открыта без описания. " + errorText(error), "error");
  }
}

function addToShelf(book) {
  if (bookById(book.id, shelf)) {
    showMessage(messages, "«" + book.title + "» уже есть на полке.", "error");
    return;
  }
  shelf.push(toShelfItem(book, "want"));
  if (remember()) {
    if (currentWork && currentWork.id === book.id) {
      renderDetail(detailRoot, currentWork, bookById(book.id, shelf));
    }
    showMessage(messages, "Добавлено на полку: " + book.title + ".", "ok");
  }
}

function removeFromShelf(id) {
  const book = bookById(id, shelf);
  if (!book) {
    return;
  }
  shelf = shelf.filter((item) => item.id !== id);
  if (remember()) {
    if (currentWork && currentWork.id === id) {
      renderDetail(detailRoot, currentWork, null);
    }
    showMessage(messages, "Книга убрана с полки.", "ok");
  }
}

function changeStatus(id, status) {
  const book = bookById(id, shelf);
  if (!book) {
    return;
  }
  book.status = status;
  if (remember()) {
    if (currentWork && currentWork.id === id) {
      renderDetail(detailRoot, currentWork, book);
    }
    showMessage(messages, "Статус обновлён: " + book.title + ".", "ok");
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.clearTimeout(searchTimer);
  applySearch(searchInput.value, "");
});

searchInput.addEventListener("input", () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => {
    applySearch(searchInput.value, "");
  }, 400);
});

[languageSelect, yearFromInput, yearToInput, sortSelect].forEach((node) => {
  node.addEventListener("change", () => {
    applySearch(searchInput.value, searchInput.value.trim() ? "" : lastQueryLabel);
  });
});

chipsRoot.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-chip]");
  if (!button) {
    return;
  }
  searchInput.value = button.dataset.chip;
  window.clearTimeout(searchTimer);
  applySearch(button.dataset.chip, button.textContent);
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    showView(tab.dataset.view);
  });
});

backCatalog.addEventListener("click", () => {
  showView("catalog");
});

catalogRoot.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !catalogRoot.contains(button)) {
    return;
  }
  const book = bookById(button.dataset.id, found);
  if (!book) {
    return;
  }
  if (button.dataset.action === "open") {
    openBook(book);
    return;
  }
  addToShelf(book);
});

detailRoot.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !detailRoot.contains(button) || !currentWork) {
    return;
  }
  if (button.dataset.action === "save") {
    addToShelf(currentWork);
    return;
  }
  if (button.dataset.action === "remove") {
    removeFromShelf(currentWork.id);
  }
});

detailRoot.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-action='status']");
  if (!select || !detailRoot.contains(select)) {
    return;
  }
  changeStatus(select.dataset.id, select.value);
});

shelfRoot.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !shelfRoot.contains(button)) {
    return;
  }
  if (button.dataset.action === "remove") {
    removeFromShelf(button.dataset.id);
    return;
  }
  if (button.dataset.action === "open") {
    const book = bookById(button.dataset.id, shelf);
    if (book) {
      openBook(book);
    }
  }
});

shelfRoot.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-action='status']");
  if (!select || !shelfRoot.contains(select)) {
    return;
  }
  changeStatus(select.dataset.id, select.value);
});

shelfSearch.addEventListener("input", paintShelf);
shelfStatus.addEventListener("change", paintShelf);
shelfSort.addEventListener("change", paintShelf);

const loaded = loadShelf();
shelf = loaded.books;
paintShelf();
renderChips(chipsRoot, CHIPS);
if (loaded.warning) {
  showMessage(messages, loaded.warning, "error");
}
applySearch("", "подборка");
