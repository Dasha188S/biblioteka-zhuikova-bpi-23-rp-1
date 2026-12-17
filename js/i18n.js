/*
  Подписи интерфейса. Книги из каталога не переводятся.
  rus и пустой фильтр — русский UI, eng — английский.
*/

const STRINGS = {
  ru: {
    title: "Библиотека",
    eyebrow: "Клиентское приложение",
    navCatalog: "Каталог",
    navShelf: "Моя полка",
    heroTitle: "Каталог книг Open Library",
    heroText: "Ищите издание, открывайте карточку и сохраняйте его на личную полку.",
    searchLabel: "Название или автор",
    searchPlaceholder: "Например: Mara i Morok, Hoover, Kiyosaki",
    language: "Язык",
    langAll: "Все",
    langRu: "Русский",
    langEn: "Английский",
    yearFrom: "Год от",
    yearTo: "Год до",
    yearFromPh: "от",
    yearToPh: "до",
    sort: "Сортировка",
    sortRelevance: "По релевантности",
    sortEditions: "По числу изданий",
    sortRating: "По рейтингу",
    sortNew: "Сначала новые",
    sortOld: "Сначала старые",
    find: "Найти",
    backCatalog: "← К каталогу",
    shelfTitle: "Моя полка",
    shelfText: "Книги, которые вы сохранили. Статус и список не пропадут после обновления.",
    shelfSearch: "Поиск на полке",
    shelfSearchPh: "Название или автор",
    status: "Статус",
    statusAll: "Все",
    statusWant: "Хочу прочитать",
    statusReading: "Читаю",
    statusDone: "Прочитано",
    sortAdded: "Сначала новые записи",
    sortTitle: "По названию",
    sortYear: "По году",
    sortStatus: "По статусу",
    open: "Открыть",
    onShelf: "На полку",
    addShelf: "Добавить на полку",
    removeShelf: "Убрать с полки",
    remove: "Убрать",
    openOL: "Открыть на Open Library",
    cardEyebrow: "Карточка издания",
    about: "О книге",
    noDescription: "Описание в каталоге не найдено.",
    authorUnknown: "Автор не указан",
    yearUnknown: "год не указан",
    editionsLine: "{year} · изданий: {n}",
    firstPublished: "Первая публикация: {year}",
    pages: "Страниц: {n}",
    pagesUnknown: "Число страниц не указано",
    editionsInCatalog: "Изданий в каталоге: {n}",
    editionsUnknown: "Число изданий не указано",
    alreadyShelf: "Уже на полке: {status}",
    notOnShelf: "На полке пока нет",
    emptyCatalog: "Книги не найдены",
    emptyShelf: "На полке пока пусто. Откройте каталог и нажмите «На полку».",
    emptyShelfFilter: "На полке нет книг по этому фильтру.",
    shown: "Показано {n} из {total} · запрос: {q}",
    found: "Найдено изданий: {n}.",
    notFound: "Книги не найдены. Измените запрос или фильтры.",
    loading: "Загрузка...",
    cardOf: "Карточка: {title}.",
    cardNoDesc: "Карточка открыта без описания. {err}",
    added: "Добавлено на полку: {title}.",
    already: "«{title}» уже есть на полке.",
    removed: "Книга убрана с полки.",
    statusUpdated: "Статус обновлён: {title}.",
    searchShort: "Для поиска введите хотя бы 2 символа.",
    yearFormat: "Год укажите четырьмя цифрами, от 1000 до 2026.",
    yearOrder: "Год «от» не может быть больше года «до».",
    errNetwork: "Нет соединения с сервером.",
    errHttp: "Сервер ответил с кодом {code}",
    errSearch: "Не удалось выполнить поиск. {err} Повторите запрос.",
    errShelf: "Не удалось сохранить полку. На странице она есть, но пропадёт после обновления.",
    shelfCorrupt: "Полка в хранилище повреждена. Открыт пустой список.",
    featured: "подборка",
    fiction: "художественная литература",
    extraArdenAbout:
      "Романтическое фэнтези Софи Анри. В Open Library этой книги пока нет, поэтому карточка добавлена в подборку приложения.",
  },
  en: {
    title: "Library",
    eyebrow: "Client application",
    navCatalog: "Catalog",
    navShelf: "My shelf",
    heroTitle: "Open Library catalog",
    heroText: "Search for an edition, open its card and save it to your shelf.",
    searchLabel: "Title or author",
    searchPlaceholder: "e.g. Mara i Morok, Hoover, Kiyosaki",
    language: "Language",
    langAll: "All",
    langRu: "Russian",
    langEn: "English",
    yearFrom: "Year from",
    yearTo: "Year to",
    yearFromPh: "from",
    yearToPh: "to",
    sort: "Sort",
    sortRelevance: "Relevance",
    sortEditions: "Most editions",
    sortRating: "Rating",
    sortNew: "Newest first",
    sortOld: "Oldest first",
    find: "Search",
    backCatalog: "← Back to catalog",
    shelfTitle: "My shelf",
    shelfText: "Books you saved. Status and list stay after you reload the page.",
    shelfSearch: "Search the shelf",
    shelfSearchPh: "Title or author",
    status: "Status",
    statusAll: "All",
    statusWant: "Want to read",
    statusReading: "Reading",
    statusDone: "Read",
    sortAdded: "Newest saved",
    sortTitle: "By title",
    sortYear: "By year",
    sortStatus: "By status",
    open: "Open",
    onShelf: "Shelf",
    addShelf: "Add to shelf",
    removeShelf: "Remove from shelf",
    remove: "Remove",
    openOL: "Open on Open Library",
    cardEyebrow: "Edition card",
    about: "About",
    noDescription: "No description in the catalog.",
    authorUnknown: "Author unknown",
    yearUnknown: "year unknown",
    editionsLine: "{year} · editions: {n}",
    firstPublished: "First published: {year}",
    pages: "Pages: {n}",
    pagesUnknown: "Page count unknown",
    editionsInCatalog: "Editions in catalog: {n}",
    editionsUnknown: "Edition count unknown",
    alreadyShelf: "On the shelf: {status}",
    notOnShelf: "Not on the shelf yet",
    emptyCatalog: "No books found",
    emptyShelf: "The shelf is empty. Open the catalog and tap “Shelf”.",
    emptyShelfFilter: "No books on the shelf match this filter.",
    shown: "Showing {n} of {total} · query: {q}",
    found: "Editions found: {n}.",
    notFound: "No books found. Change the query or filters.",
    loading: "Loading...",
    cardOf: "Card: {title}.",
    cardNoDesc: "Card opened without a description. {err}",
    added: "Added to shelf: {title}.",
    already: "“{title}” is already on the shelf.",
    removed: "Book removed from the shelf.",
    statusUpdated: "Status updated: {title}.",
    searchShort: "Enter at least 2 characters.",
    yearFormat: "Enter a 4-digit year from 1000 to 2026.",
    yearOrder: "The “from” year cannot be later than the “to” year.",
    errNetwork: "No connection to the server.",
    errHttp: "Server returned status {code}",
    errSearch: "Search failed. {err} Try again.",
    errShelf: "Could not save the shelf. It is on the page now but will disappear after reload.",
    shelfCorrupt: "Shelf data was damaged. The list was reset.",
    featured: "featured",
    fiction: "fiction",
    extraArdenAbout:
      "Romantic fantasy by Sophie Henri. This title is not in Open Library yet, so it is in the app collection.",
  },
};

let locale = "ru";

export function uiLocale(languageFilter) {
  return languageFilter === "eng" ? "en" : "ru";
}

export function setLocale(languageFilter) {
  locale = uiLocale(languageFilter);
  document.documentElement.lang = locale === "en" ? "en" : "ru";
  return locale;
}

export function currentLocale() {
  return locale;
}

export function t(key, vars) {
  const table = STRINGS[locale] || STRINGS.ru;
  let text = table[key] || STRINGS.ru[key] || key;
  if (vars) {
    Object.keys(vars).forEach((name) => {
      text = text.split("{" + name + "}").join(String(vars[name]));
    });
  }
  return text;
}

export function applyStatic() {
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
  });
}
