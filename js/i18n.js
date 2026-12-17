/*
  Подписи интерфейса и русские названия книг в фильтре «Русский».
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
    langFr: "Французский",
    langDe: "Немецкий",
    langEs: "Испанский",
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
    langFr: "French",
    langDe: "German",
    langEs: "Spanish",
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

const BOOK_NAMES = [
  {
    ids: ["/works/OL34322905W"],
    en: "Mara i Morok",
    ru: "Мара и Морок",
    authorEn: "Arden Liya",
    authorRu: "Лия Арден",
    ruAbout: "Фэнтези Лии Арден. Мара оказывается связана с Мороком, и привычный мир больше не кажется безопасным.",
  },
  {
    ids: ["/works/OL34322906W"],
    en: "Mara i Morok. Osobennaia Ten",
    ru: "Мара и Морок. Особенная Тень",
    authorEn: "Arden Liia",
    authorRu: "Лия Арден",
    ruAbout: "Продолжение истории Мары и Морока: тень прошлого не отпускает, и цена силы становится выше.",
  },
  {
    ids: ["/works/OL18020194W"],
    en: "It Ends With Us",
    ru: "Твоё сердце будет разбито",
    authorEn: "Colleen Hoover",
    authorRu: "Колин Гувер",
    ruAbout: "Роман Колин Гувер о Лили Блум и отношениях, из которых очень трудно уйти, даже когда любовь причиняет боль.",
  },
  {
    ids: ["/works/OL2010879W"],
    en: "Rich Dad, Poor Dad",
    ru: "Богатый папа, бедный папа",
    authorEn: "Robert T. Kiyosaki",
    authorRu: "Роберт Кийосаки",
    ruAbout: "Роберт Кийосаки сравнивает привычки «бедного папы» и «богатого папы» и объясняет, как по-разному люди думают о деньгах.",
  },
  {
    en: "Rich Dad Poor Dad",
    ru: "Богатый папа, бедный папа",
    authorEn: "Robert T. Kiyosaki",
    authorRu: "Роберт Кийосаки",
    ruAbout: "Роберт Кийосаки сравнивает привычки «бедного папы» и «богатого папы» и объясняет, как по-разному люди думают о деньгах.",
  },
  {
    ids: ["/works/OL18147687W"],
    en: "The Body Keeps the Score",
    ru: "Тело помнит всё",
    authorEn: "Bessel van der Kolk",
    authorRu: "Бессел ван дер Колк",
    ruAbout: "Книга психиатра Бессела ван дер Колка о травме: как она остаётся в теле и мозге и какие способы помогают восстанавливаться.",
  },
  {
    ids: ["/works/OL66554W"],
    en: "Pride and Prejudice",
    ru: "Гордость и предубеждение",
    authorEn: "Jane Austen",
    authorRu: "Джейн Остин",
    ruAbout: "Роман Джейн Остин. Элизабет Беннет сталкивается с гордыней мистера Дарси. Сначала они судят друг друга слишком быстро, но со временем предрассудки слабеют.",
  },
  {
    ids: ["/works/local-princess-ardena"],
    en: "The Games of Kings. Princess Arden",
    ru: "Игры королей. Принцесса Ардена",
    authorEn: "Sophie Henri",
    authorRu: "Софи Анри",
    ruAbout: "Романтическое фэнтези Софи Анри. Принцесса Ардена оказывается между долгом двора, интригами и своим выбором.",
  },
  {
    en: "Atomic Habits",
    ru: "Атомные привычки",
    authorEn: "James Clear",
    authorRu: "Джеймс Клир",
    ruAbout: "Джеймс Клир о маленьких привычках, которые по чуть-чуть складываются в большие перемены.",
  },
  {
    en: "The Hunger Games",
    ru: "Голодные игры",
    authorEn: "Suzanne Collins",
    authorRu: "Сьюзен Коллинз",
    ruAbout: "Катнисс Эвердин выходит на Голодные игры, чтобы спасти сестру, и бросает вызов жестокому Капитолию.",
  },
  {
    en: "Twilight",
    ru: "Сумерки",
    authorEn: "Stephenie Meyer",
    authorRu: "Стефани Майер",
    ruAbout: "Белла Свон переезжает в Форкс и влюбляется в вампира Эдварда Каллена.",
  },
  {
    en: "Fourth Wing",
    ru: "Четвёртое крыло",
    authorEn: "Rebecca Yarros",
    authorRu: "Ребекка Яррос",
    ruAbout: "Вайолет попадает в военный колледж наездников драконов, где выжить важнее, чем просто учиться.",
  },
  {
    en: "A Court of Thorns and Roses",
    ru: "Двор шипов и роз",
    authorEn: "Sarah J. Maas",
    authorRu: "Сара Маас",
    ruAbout: "Фейра оказывается в мире фейри и заключает опасный договор, от которого зависит её судьба.",
  },
  {
    en: "The Midnight Library",
    ru: "Полночная библиотека",
    authorEn: "Matt Haig",
    authorRu: "Мэтт Хейг",
    ruAbout: "Нора попадает в библиотеку между жизнью и смертью и пробует другие варианты своей судьбы.",
  },
  {
    en: "Normal People",
    ru: "Нормальные люди",
    authorEn: "Sally Rooney",
    authorRu: "Салли Руни",
    ruAbout: "История Коннелла и Марианны: они сближаются, отдаляются и снова ищут друг друга.",
  },
  {
    en: "Project Hail Mary",
    ru: "Проект «Аве Мария»",
    authorEn: "Andy Weir",
    authorRu: "Энди Вейер",
    ruAbout: "Астронавт Рэйленд Грейс просыпается в одиночной миссии, от которой зависит Земля.",
  },
  {
    en: "The Seven Husbands of Evelyn Hugo",
    ru: "Семь мужей Эвелин Хьюго",
    authorEn: "Taylor Jenkins Reid",
    authorRu: "Тейлор Дженкинс Рейд",
    ruAbout: "Старая голливудская звезда рассказывает журналистке правду о славе, любви и семи браках.",
  },
  {
    en: "Where the Crawdads Sing",
    ru: "Там, где раки поют",
    authorEn: "Delia Owens",
    authorRu: "Дилия Оуэнс",
    ruAbout: "Кая растёт одна на болотах Северной Каролины, и её жизнь пересекается с расследованием убийства.",
  },
  {
    en: "Ugly Love",
    ru: "Уродливая любовь",
    authorEn: "Colleen Hoover",
    authorRu: "Колин Гувер",
    ruAbout: "Тейт и Майлз договариваются о отношениях без чувств — и эта договорённость быстро ломается.",
  },
  {
    en: "Verity",
    ru: "Верити",
    authorEn: "Colleen Hoover",
    authorRu: "Колин Гувер",
    ruAbout: "Писательница Лоуэн дописывает чужие книги и находит рукопись, которую лучше было не читать.",
  },
  {
    en: "1984",
    ru: "1984",
    authorEn: "George Orwell",
    authorRu: "Джордж Оруэлл",
    ruAbout: "Роман Оруэлла о тотальном контроле: Уинстон Смит пытается мыслить свободно в мире Большого Брата.",
  },
  {
    en: "Dune",
    ru: "Дюна",
    authorEn: "Frank Herbert",
    authorRu: "Фрэнк Герберт",
    ruAbout: "Пол Атрейдес оказывается на пустынной планете Арракис, где пряность, власть и выживание связаны вместе.",
  },
  {
    en: "Harry Potter",
    ru: "Гарри Поттер",
    authorEn: "J. K. Rowling",
    authorRu: "Дж. К. Роулинг",
    ruAbout: "Школьник-волшебник Гарри Поттер попадает в Хогвартс и узнаёт, что его судьба связана с Волан-де-Мортом.",
  },
  {
    en: "It Ends with Us",
    ru: "Твоё сердце будет разбито",
    authorEn: "Colleen Hoover",
    authorRu: "Колин Гувер",
    ruAbout: "Роман Колин Гувер о Лили Блум и отношениях, из которых очень трудно уйти, даже когда любовь причиняет боль.",
  },
  {
    en: "Это заканчивается нами",
    ru: "Твоё сердце будет разбито",
    authorEn: "Colleen Hoover",
    authorRu: "Колин Гувер",
    ruAbout: "Роман Колин Гувер о Лили Блум и отношениях, из которых очень трудно уйти, даже когда любовь причиняет боль.",
  },
];

const BOOK_BY_ID = new Map();
const BOOK_BY_TITLE = new Map();

function normTitle(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-z0-9а-я]+/gi, " ")
    .trim();
}

BOOK_NAMES.forEach((item) => {
  (item.ids || []).forEach((id) => {
    BOOK_BY_ID.set(id, item);
  });
  BOOK_BY_TITLE.set(normTitle(item.en), item);
  BOOK_BY_TITLE.set(normTitle(item.ru), item);
});

function lookupBook(book) {
  if (!book) {
    return null;
  }
  if (book.id && BOOK_BY_ID.has(book.id)) {
    return BOOK_BY_ID.get(book.id);
  }
  return BOOK_BY_TITLE.get(normTitle(book.title)) || null;
}

let locale = "ru";
let catalogLang = "";

export function uiLocale(languageFilter) {
  return languageFilter === "eng" ? "en" : "ru";
}

export function setLocale(languageFilter) {
  catalogLang = languageFilter || "";
  locale = uiLocale(languageFilter);
  document.documentElement.lang = locale === "en" ? "en" : "ru";
  return locale;
}

export function currentLocale() {
  return locale;
}

export function displayTitle(book) {
  const hit = lookupBook(book);
  if (locale === "en") {
    return (hit && hit.en) || book.title;
  }
  return (hit && hit.ru) || book.title;
}

export function displayAuthor(book) {
  const hit = lookupBook(book);
  const fallback = book.authors || "";
  if (locale === "en") {
    return (hit && hit.authorEn) || fallback;
  }
  return (hit && hit.authorRu) || fallback;
}

function hasCyrillic(text) {
  return /[А-Яа-яЁё]/.test(String(text || ""));
}

export function titleIsRussian(book) {
  return hasCyrillic(displayTitle(book));
}

function wantsRussianAbout(book) {
  const hit = lookupBook(book);
  const title = displayTitle(book);
  return hasCyrillic(title) || (locale !== "en" && hit && title === hit.ru);
}

export function displayDescription(book) {
  const hit = lookupBook(book);
  const raw = String(book.description || "").trim();
  if (wantsRussianAbout(book)) {
    if (hit && hit.ruAbout) {
      return hit.ruAbout;
    }
    if (hasCyrillic(raw)) {
      return raw;
    }
    return "";
  }
  return raw;
}

export function emptyDescription(book) {
  if (wantsRussianAbout(book)) {
    return "Описание на русском в каталоге не найдено.";
  }
  return t("noDescription");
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
