/*
  Подписи интерфейса и названия книг по языку фильтра.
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
  fr: {
    title: "Bibliothèque",
    eyebrow: "Application cliente",
    navCatalog: "Catalogue",
    navShelf: "Mon étagère",
    heroTitle: "Catalogue Open Library",
    heroText: "Cherchez une édition, ouvrez la fiche et enregistrez-la sur votre étagère.",
    searchLabel: "Titre ou auteur",
    searchPlaceholder: "Ex. : Mara i Morok, Hoover, Kiyosaki",
    language: "Langue",
    langAll: "Tous",
    langRu: "Russe",
    langEn: "Anglais",
    langFr: "Français",
    langDe: "Allemand",
    langEs: "Espagnol",
    yearFrom: "Année de",
    yearTo: "Année à",
    yearFromPh: "de",
    yearToPh: "à",
    sort: "Tri",
    sortRelevance: "Pertinence",
    sortEditions: "Nombre d'éditions",
    sortRating: "Note",
    sortNew: "Plus récentes",
    sortOld: "Plus anciennes",
    find: "Rechercher",
    backCatalog: "← Vers le catalogue",
    shelfTitle: "Mon étagère",
    shelfText: "Livres enregistrés. Le statut et la liste restent après le rechargement.",
    shelfSearch: "Recherche sur l'étagère",
    shelfSearchPh: "Titre ou auteur",
    status: "Statut",
    statusAll: "Tous",
    statusWant: "À lire",
    statusReading: "En cours",
    statusDone: "Lu",
    sortAdded: "Derniers ajoutés",
    sortTitle: "Par titre",
    sortYear: "Par année",
    sortStatus: "Par statut",
    open: "Ouvrir",
    onShelf: "Étagère",
    addShelf: "Ajouter à l'étagère",
    removeShelf: "Retirer de l'étagère",
    remove: "Retirer",
    openOL: "Ouvrir sur Open Library",
    cardEyebrow: "Fiche d'édition",
    about: "À propos",
    noDescription: "Aucune description dans le catalogue.",
    authorUnknown: "Auteur inconnu",
    yearUnknown: "année inconnue",
    editionsLine: "{year} · éditions : {n}",
    firstPublished: "Première publication : {year}",
    pages: "Pages : {n}",
    pagesUnknown: "Nombre de pages inconnu",
    editionsInCatalog: "Éditions au catalogue : {n}",
    editionsUnknown: "Nombre d'éditions inconnu",
    alreadyShelf: "Déjà sur l'étagère : {status}",
    notOnShelf: "Pas encore sur l'étagère",
    emptyCatalog: "Aucun livre trouvé",
    emptyShelf: "L'étagère est vide. Ouvrez le catalogue et appuyez sur « Étagère ».",
    emptyShelfFilter: "Aucun livre ne correspond à ce filtre.",
    shown: "Affiché {n} sur {total} · requête : {q}",
    found: "Éditions trouvées : {n}.",
    notFound: "Aucun livre trouvé. Modifiez la requête ou les filtres.",
    loading: "Chargement...",
    cardOf: "Fiche : {title}.",
    cardNoDesc: "Fiche ouverte sans description. {err}",
    added: "Ajouté à l'étagère : {title}.",
    already: "« {title} » est déjà sur l'étagère.",
    removed: "Livre retiré de l'étagère.",
    statusUpdated: "Statut mis à jour : {title}.",
    searchShort: "Saisissez au moins 2 caractères.",
    yearFormat: "Indiquez une année à 4 chiffres, de 1000 à 2026.",
    yearOrder: "L'année « de » ne peut pas être postérieure à l'année « à ».",
    errNetwork: "Pas de connexion au serveur.",
    errHttp: "Le serveur a répondu avec le code {code}",
    errSearch: "La recherche a échoué. {err} Réessayez.",
    errShelf: "Impossible d'enregistrer l'étagère. Elle est sur la page, mais disparaîtra au rechargement.",
    shelfCorrupt: "Données de l'étagère endommagées. Liste réinitialisée.",
    featured: "sélection",
    fiction: "fiction",
    extraArdenAbout:
      "Fantasy romantique de Sophie Henri. Ce titre n'est pas encore dans Open Library, il est donc dans la sélection de l'application.",
  },
  de: {
    title: "Bibliothek",
    eyebrow: "Client-Anwendung",
    navCatalog: "Katalog",
    navShelf: "Mein Regal",
    heroTitle: "Open-Library-Katalog",
    heroText: "Suchen Sie eine Ausgabe, öffnen Sie die Karte und speichern Sie sie im Regal.",
    searchLabel: "Titel oder Autor",
    searchPlaceholder: "z. B. Mara i Morok, Hoover, Kiyosaki",
    language: "Sprache",
    langAll: "Alle",
    langRu: "Russisch",
    langEn: "Englisch",
    langFr: "Französisch",
    langDe: "Deutsch",
    langEs: "Spanisch",
    yearFrom: "Jahr von",
    yearTo: "Jahr bis",
    yearFromPh: "von",
    yearToPh: "bis",
    sort: "Sortierung",
    sortRelevance: "Relevanz",
    sortEditions: "Nach Ausgaben",
    sortRating: "Bewertung",
    sortNew: "Neueste zuerst",
    sortOld: "Älteste zuerst",
    find: "Suchen",
    backCatalog: "← Zum Katalog",
    shelfTitle: "Mein Regal",
    shelfText: "Gespeicherte Bücher. Status und Liste bleiben nach dem Neuladen.",
    shelfSearch: "Im Regal suchen",
    shelfSearchPh: "Titel oder Autor",
    status: "Status",
    statusAll: "Alle",
    statusWant: "Möchte lesen",
    statusReading: "Lese gerade",
    statusDone: "Gelesen",
    sortAdded: "Zuletzt gespeichert",
    sortTitle: "Nach Titel",
    sortYear: "Nach Jahr",
    sortStatus: "Nach Status",
    open: "Öffnen",
    onShelf: "Ins Regal",
    addShelf: "Ins Regal legen",
    removeShelf: "Aus dem Regal",
    remove: "Entfernen",
    openOL: "Auf Open Library öffnen",
    cardEyebrow: "Ausgabenkarte",
    about: "Über das Buch",
    noDescription: "Keine Beschreibung im Katalog.",
    authorUnknown: "Autor unbekannt",
    yearUnknown: "Jahr unbekannt",
    editionsLine: "{year} · Ausgaben: {n}",
    firstPublished: "Erstveröffentlichung: {year}",
    pages: "Seiten: {n}",
    pagesUnknown: "Seitenzahl unbekannt",
    editionsInCatalog: "Ausgaben im Katalog: {n}",
    editionsUnknown: "Anzahl der Ausgaben unbekannt",
    alreadyShelf: "Bereits im Regal: {status}",
    notOnShelf: "Noch nicht im Regal",
    emptyCatalog: "Keine Bücher gefunden",
    emptyShelf: "Das Regal ist leer. Öffnen Sie den Katalog und tippen Sie auf „Ins Regal“.",
    emptyShelfFilter: "Keine Bücher passen zu diesem Filter.",
    shown: "Gezeigt {n} von {total} · Anfrage: {q}",
    found: "Gefundene Ausgaben: {n}.",
    notFound: "Keine Bücher gefunden. Ändern Sie Anfrage oder Filter.",
    loading: "Laden...",
    cardOf: "Karte: {title}.",
    cardNoDesc: "Karte ohne Beschreibung geöffnet. {err}",
    added: "Ins Regal gelegt: {title}.",
    already: "„{title}“ ist schon im Regal.",
    removed: "Buch aus dem Regal entfernt.",
    statusUpdated: "Status aktualisiert: {title}.",
    searchShort: "Mindestens 2 Zeichen eingeben.",
    yearFormat: "Jahr vierstellig angeben, von 1000 bis 2026.",
    yearOrder: "Das Jahr „von“ darf nicht nach dem Jahr „bis“ liegen.",
    errNetwork: "Keine Verbindung zum Server.",
    errHttp: "Server antwortete mit Code {code}",
    errSearch: "Suche fehlgeschlagen. {err} Bitte erneut versuchen.",
    errShelf: "Regal konnte nicht gespeichert werden. Es ist auf der Seite, verschwindet aber nach dem Neuladen.",
    shelfCorrupt: "Regaldaten beschädigt. Liste zurückgesetzt.",
    featured: "Auswahl",
    fiction: "Belletristik",
    extraArdenAbout:
      "Romantasy von Sophie Henri. Dieser Titel ist noch nicht in Open Library, daher steht er in der App-Auswahl.",
  },
  es: {
    title: "Biblioteca",
    eyebrow: "Aplicación cliente",
    navCatalog: "Catálogo",
    navShelf: "Mi estante",
    heroTitle: "Catálogo de Open Library",
    heroText: "Busca una edición, abre la ficha y guárdala en tu estante.",
    searchLabel: "Título o autor",
    searchPlaceholder: "Ej.: Mara i Morok, Hoover, Kiyosaki",
    language: "Idioma",
    langAll: "Todos",
    langRu: "Ruso",
    langEn: "Inglés",
    langFr: "Francés",
    langDe: "Alemán",
    langEs: "Español",
    yearFrom: "Año desde",
    yearTo: "Año hasta",
    yearFromPh: "desde",
    yearToPh: "hasta",
    sort: "Orden",
    sortRelevance: "Relevancia",
    sortEditions: "Por ediciones",
    sortRating: "Valoración",
    sortNew: "Más recientes",
    sortOld: "Más antiguos",
    find: "Buscar",
    backCatalog: "← Al catálogo",
    shelfTitle: "Mi estante",
    shelfText: "Libros guardados. El estado y la lista se conservan al recargar.",
    shelfSearch: "Buscar en el estante",
    shelfSearchPh: "Título o autor",
    status: "Estado",
    statusAll: "Todos",
    statusWant: "Quiero leer",
    statusReading: "Leyendo",
    statusDone: "Leído",
    sortAdded: "Últimos guardados",
    sortTitle: "Por título",
    sortYear: "Por año",
    sortStatus: "Por estado",
    open: "Abrir",
    onShelf: "Al estante",
    addShelf: "Añadir al estante",
    removeShelf: "Quitar del estante",
    remove: "Quitar",
    openOL: "Abrir en Open Library",
    cardEyebrow: "Ficha de edición",
    about: "Sobre el libro",
    noDescription: "No hay descripción en el catálogo.",
    authorUnknown: "Autor desconocido",
    yearUnknown: "año desconocido",
    editionsLine: "{year} · ediciones: {n}",
    firstPublished: "Primera publicación: {year}",
    pages: "Páginas: {n}",
    pagesUnknown: "Número de páginas desconocido",
    editionsInCatalog: "Ediciones en el catálogo: {n}",
    editionsUnknown: "Número de ediciones desconocido",
    alreadyShelf: "Ya en el estante: {status}",
    notOnShelf: "Aún no está en el estante",
    emptyCatalog: "No se encontraron libros",
    emptyShelf: "El estante está vacío. Abre el catálogo y pulsa «Al estante».",
    emptyShelfFilter: "Ningún libro coincide con este filtro.",
    shown: "Mostrados {n} de {total} · consulta: {q}",
    found: "Ediciones encontradas: {n}.",
    notFound: "No se encontraron libros. Cambia la consulta o los filtros.",
    loading: "Cargando...",
    cardOf: "Ficha: {title}.",
    cardNoDesc: "Ficha abierta sin descripción. {err}",
    added: "Añadido al estante: {title}.",
    already: "«{title}» ya está en el estante.",
    removed: "Libro quitado del estante.",
    statusUpdated: "Estado actualizado: {title}.",
    searchShort: "Introduce al menos 2 caracteres.",
    yearFormat: "Indica un año de 4 cifras, de 1000 a 2026.",
    yearOrder: "El año «desde» no puede ser posterior al año «hasta».",
    errNetwork: "Sin conexión con el servidor.",
    errHttp: "El servidor respondió con el código {code}",
    errSearch: "La búsqueda falló. {err} Inténtalo de nuevo.",
    errShelf: "No se pudo guardar el estante. Está en la página, pero desaparecerá al recargar.",
    shelfCorrupt: "Datos del estante dañados. Lista reiniciada.",
    featured: "selección",
    fiction: "ficción",
    extraArdenAbout:
      "Fantasía romántica de Sophie Henri. Este título aún no está en Open Library, por eso está en la selección de la aplicación.",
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

const BOOK_I18N = {
  "Mara i Morok": {
    fr: "Mara i Morok",
    de: "Mara i Morok",
    es: "Mara i Morok",
    frAbout: "Fantasy de Liya Arden. Mara se retrouve liée à Morok, et le monde habituel n'est plus sûr.",
    deAbout: "Fantasy von Liya Arden. Mara wird mit Morok verbunden, und die gewohnte Welt ist nicht mehr sicher.",
    esAbout: "Fantasía de Liya Arden. Mara queda unida a Morok, y el mundo de siempre deja de ser seguro.",
  },
  "Mara i Morok. Osobennaia Ten": {
    fr: "Mara i Morok. L'ombre particulière",
    de: "Mara i Morok. Der besondere Schatten",
    es: "Mara i Morok. La sombra especial",
    frAbout: "La suite de Mara et Morok : le passé ne lâche pas, et le prix du pouvoir augmente.",
    deAbout: "Fortsetzung von Mara und Morok: die Vergangenheit lässt nicht locker, und der Preis der Macht steigt.",
    esAbout: "Continuación de Mara y Morok: el pasado no suelta, y el precio del poder sube.",
  },
  "It Ends With Us": {
    fr: "Jamais plus",
    de: "Nur noch ein einziges Mal",
    es: "Romper el círculo",
    frAbout: "Roman de Colleen Hoover sur Lily Bloom et une relation dont il est très difficile de sortir, même quand l'amour fait mal.",
    deAbout: "Roman von Colleen Hoover über Lily Bloom und eine Beziehung, aus der man kaum herauskommt, selbst wenn die Liebe wehtut.",
    esAbout: "Novela de Colleen Hoover sobre Lily Bloom y una relación de la que es muy difícil salir, aunque el amor haga daño.",
  },
  "It Ends with Us": {
    fr: "Jamais plus",
    de: "Nur noch ein einziges Mal",
    es: "Romper el círculo",
    frAbout: "Roman de Colleen Hoover sur Lily Bloom et une relation dont il est très difficile de sortir, même quand l'amour fait mal.",
    deAbout: "Roman von Colleen Hoover über Lily Bloom und eine Beziehung, aus der man kaum herauskommt, selbst wenn die Liebe wehtut.",
    esAbout: "Novela de Colleen Hoover sobre Lily Bloom y una relación de la que es muy difícil salir, aunque el amor haga daño.",
  },
  "Rich Dad, Poor Dad": {
    fr: "Père riche, père pauvre",
    de: "Reicher Vater, armer Vater",
    es: "Padre rico, padre pobre",
    frAbout: "Robert Kiyosaki compare les habitudes du « père pauvre » et du « père riche » et explique comment les gens pensent l'argent.",
    deAbout: "Robert Kiyosaki vergleicht die Gewohnheiten des «armen Vaters» und des «reichen Vaters» und erklärt, wie Menschen über Geld denken.",
    esAbout: "Robert Kiyosaki compara los hábitos del «papá pobre» y del «papá rico» y explica cómo la gente piensa el dinero.",
  },
  "Rich Dad Poor Dad": {
    fr: "Père riche, père pauvre",
    de: "Reicher Vater, armer Vater",
    es: "Padre rico, padre pobre",
    frAbout: "Robert Kiyosaki compare les habitudes du « père pauvre » et du « père riche » et explique comment les gens pensent l'argent.",
    deAbout: "Robert Kiyosaki vergleicht die Gewohnheiten des «armen Vaters» und des «reichen Vaters» und erklärt, wie Menschen über Geld denken.",
    esAbout: "Robert Kiyosaki compara los hábitos del «papá pobre» y del «papá rico» y explica cómo la gente piensa el dinero.",
  },
  "The Body Keeps the Score": {
    fr: "Le corps n'oublie rien",
    de: "Verkörperter Schrecken",
    es: "El cuerpo lleva la cuenta",
    frAbout: "Le psychiatre Bessel van der Kolk sur le trauma : comment il reste dans le corps et le cerveau, et quelles pistes aident à se rétablir.",
    deAbout: "Der Psychiater Bessel van der Kolk über Trauma: wie es in Körper und Gehirn bleibt und welche Wege beim Heilen helfen.",
    esAbout: "El psiquiatra Bessel van der Kolk sobre el trauma: cómo permanece en el cuerpo y el cerebro, y qué caminos ayudan a recuperarse.",
  },
  "Pride and Prejudice": {
    fr: "Orgueil et Préjugés",
    de: "Stolz und Vorurteil",
    es: "Orgullo y prejuicio",
    frAbout: "Roman de Jane Austen. Elizabeth Bennet se heurte à l'orgueil de M. Darcy. Ils se jugent trop vite, puis les préjugés s'effacent.",
    deAbout: "Roman von Jane Austen. Elizabeth Bennet trifft auf den stolzen Mr. Darcy. Zuerst urteilen sie voreilig, dann weichen die Vorurteile.",
    esAbout: "Novela de Jane Austen. Elizabeth Bennet se enfrenta al orgullo del señor Darcy. Al principio se juzgan demasiado rápido, luego ceden los prejuicios.",
  },
  "The Games of Kings. Princess Arden": {
    fr: "Les jeux des rois. Princesse Arden",
    de: "Die Spiele der Könige. Prinzessin Arden",
    es: "Juegos de reyes. Princesa Arden",
    frAbout: "Fantasy romantique de Sophie Henri. La princesse Arden est prise entre le devoir de la cour, les intrigues et son propre choix.",
    deAbout: "Romantasy von Sophie Henri. Prinzessin Arden steht zwischen Hofpflicht, Intrigen und ihrer eigenen Wahl.",
    esAbout: "Fantasía romántica de Sophie Henri. La princesa Arden queda entre el deber de la corte, las intrigas y su propia elección.",
  },
  "Atomic Habits": {
    fr: "Un rien peut tout changer",
    de: "Die 1%-Methode",
    es: "Hábitos atómicos",
    frAbout: "James Clear sur les toutes petites habitudes qui, peu à peu, deviennent de grands changements.",
    deAbout: "James Clear über kleine Gewohnheiten, die sich nach und nach zu großen Veränderungen addieren.",
    esAbout: "James Clear sobre hábitos pequeños que, poco a poco, se convierten en grandes cambios.",
  },
  "The Hunger Games": {
    fr: "Hunger Games",
    de: "Die Tribute von Panem",
    es: "Los juegos del hambre",
    frAbout: "Katniss Everdeen entre dans les Hunger Games pour sauver sa sœur et défie le Capitole.",
    deAbout: "Katniss Everdeen geht in die Hungerspiele, um ihre Schwester zu retten, und stellt das Kapitol in Frage.",
    esAbout: "Katniss Everdeen entra en los Juegos del Hambre para salvar a su hermana y desafía al Capitolio.",
  },
  Twilight: {
    fr: "Fascination",
    de: "Bis(s) zum Morgengrauen",
    es: "Crepúsculo",
    frAbout: "Bella Swan s'installe à Forks et tombe amoureuse du vampire Edward Cullen.",
    deAbout: "Bella Swan zieht nach Forks und verliebt sich in den Vampir Edward Cullen.",
    esAbout: "Bella Swan se muda a Forks y se enamora del vampiro Edward Cullen.",
  },
  "Fourth Wing": {
    fr: "Fourth Wing",
    de: "Fourth Wing",
    es: "Alas de sangre",
    frAbout: "Violet entre dans un collège militaire de cavaliers de dragons, où survivre compte plus qu'étudier.",
    deAbout: "Violet kommt an eine Militärakademie für Drachenreiter, wo Überleben wichtiger ist als Lernen.",
    esAbout: "Violet entra en un colegio militar de jinetes de dragón, donde sobrevivir importa más que estudiar.",
  },
  "A Court of Thorns and Roses": {
    fr: "Un palais d'épines et de roses",
    de: "Das Reich der sieben Höfe",
    es: "Una corte de rosas y espinas",
    frAbout: "Feyre arrive dans le monde des fae et conclut un pacte dangereux dont dépend son destin.",
    deAbout: "Feyre gerät in die Welt der Fae und schließt einen gefährlichen Pakt, von dem ihr Schicksal abhängt.",
    esAbout: "Feyre llega al mundo de los fae y cierra un pacto peligroso del que depende su destino.",
  },
  "The Midnight Library": {
    fr: "La Bibliothèque de minuit",
    de: "Die Mitternachtsbibliothek",
    es: "La biblioteca de medianoche",
    frAbout: "Nora arrive dans une bibliothèque entre la vie et la mort et essaie d'autres versions de sa destinée.",
    deAbout: "Nora kommt in eine Bibliothek zwischen Leben und Tod und probiert andere Versionen ihres Schicksals.",
    esAbout: "Nora llega a una biblioteca entre la vida y la muerte y prueba otras versiones de su destino.",
  },
  "Normal People": {
    fr: "Normal People",
    de: "Normale Menschen",
    es: "Gente normal",
    frAbout: "L'histoire de Connell et Marianne : ils se rapprochent, s'éloignent, puis se cherchent encore.",
    deAbout: "Die Geschichte von Connell und Marianne: sie kommen sich nah, entfernen sich und suchen einander wieder.",
    esAbout: "La historia de Connell y Marianne: se acercan, se alejan y vuelven a buscarse.",
  },
  "Project Hail Mary": {
    fr: "Projet Hail Mary",
    de: "Der Astronaut",
    es: "Proyecto Hail Mary",
    frAbout: "L'astronaute Ryland Grace se réveille dans une mission en solitaire dont dépend la Terre.",
    deAbout: "Astronaut Ryland Grace wacht in einer Solo-Mission auf, von der die Erde abhängt.",
    esAbout: "El astronauta Ryland Grace despierta en una misión en solitario de la que depende la Tierra.",
  },
  "The Seven Husbands of Evelyn Hugo": {
    fr: "Les sept maris d'Evelyn Hugo",
    de: "Die sieben Ehemänner der Evelyn Hugo",
    es: "Los siete maridos de Evelyn Hugo",
    frAbout: "Une vieille star d'Hollywood raconte à une journaliste la vérité sur la gloire, l'amour et sept mariages.",
    deAbout: "Ein alter Hollywoodstar erzählt einer Journalistin die Wahrheit über Ruhm, Liebe und sieben Ehen.",
    esAbout: "Una vieja estrella de Hollywood cuenta a una periodista la verdad sobre la fama, el amor y siete matrimonios.",
  },
  "Where the Crawdads Sing": {
    fr: "Là où chantent les écrevisses",
    de: "Der Gesang der Flusskrebse",
    es: "La chica salvaje",
    frAbout: "Kya grandit seule dans les marais de Caroline du Nord, et sa vie croise une enquête pour meurtre.",
    deAbout: "Kya wächst allein in den Sümpfen North Carolinas auf, und ihr Leben kreuzt eine Mordermittlung.",
    esAbout: "Kya crece sola en los pantanos de Carolina del Norte, y su vida se cruza con una investigación por asesinato.",
  },
  "Ugly Love": {
    fr: "Ugly Love",
    de: "Ugly Love",
    es: "Ugly Love",
    frAbout: "Tate et Miles conviennent d'une relation sans sentiments — et cet accord casse très vite.",
    deAbout: "Tate und Miles vereinbaren eine Beziehung ohne Gefühle — und die Abmachung bricht schnell.",
    esAbout: "Tate y Miles pactan una relación sin sentimientos, y el acuerdo se rompe muy pronto.",
  },
  Verity: {
    fr: "Verity",
    de: "Verity",
    es: "Verity",
    frAbout: "La romancière Lowen termine les livres d'une autre auteure et trouve un manuscrit qu'il valait mieux ne pas lire.",
    deAbout: "Die Schriftstellerin Lowen schreibt fremde Bücher zu Ende und findet ein Manuskript, das sie besser nicht gelesen hätte.",
    esAbout: "La escritora Lowen termina los libros de otra autora y encuentra un manuscrito que más valía no leer.",
  },
  1984: {
    fr: "1984",
    de: "1984",
    es: "1984",
    frAbout: "Roman d'Orwell sur le contrôle total : Winston Smith tente de penser librement dans le monde de Big Brother.",
    deAbout: "Orwells Roman über totale Kontrolle: Winston Smith versucht, im Reich von Big Brother frei zu denken.",
    esAbout: "Novela de Orwell sobre el control total: Winston Smith intenta pensar en libertad en el mundo del Gran Hermano.",
  },
  Dune: {
    fr: "Dune",
    de: "Der Wüstenplanet",
    es: "Dune",
    frAbout: "Paul Atréides arrive sur la planète désertique Arrakis, où l'épice, le pouvoir et la survie sont liés.",
    deAbout: "Paul Atreides gerät auf den Wüstenplaneten Arrakis, wo Gewürz, Macht und Überleben zusammenhängen.",
    esAbout: "Paul Atreides llega al planeta desierto Arrakis, donde la especia, el poder y la supervivencia van juntos.",
  },
  "Harry Potter": {
    fr: "Harry Potter",
    de: "Harry Potter",
    es: "Harry Potter",
    frAbout: "L'élève sorcier Harry Potter entre à Poudlard et découvre que son destin est lié à Voldemort.",
    deAbout: "Der Zauberschüler Harry Potter kommt nach Hogwarts und erfährt, dass sein Schicksal mit Voldemort verbunden ist.",
    esAbout: "El joven mago Harry Potter llega a Hogwarts y descubre que su destino está unido a Voldemort.",
  },
  "Это заканчивается нами": {
    fr: "Jamais plus",
    de: "Nur noch ein einziges Mal",
    es: "Romper el círculo",
    frAbout: "Roman de Colleen Hoover sur Lily Bloom et une relation dont il est très difficile de sortir, même quand l'amour fait mal.",
    deAbout: "Roman von Colleen Hoover über Lily Bloom und eine Beziehung, aus der man kaum herauskommt, selbst wenn die Liebe wehtut.",
    esAbout: "Novela de Colleen Hoover sobre Lily Bloom y una relación de la que es muy difícil salir, aunque el amor haga daño.",
  },
};

BOOK_NAMES.forEach((item) => {
  const extra = BOOK_I18N[item.en];
  if (extra) {
    Object.keys(extra).forEach((key) => {
      item[key] = extra[key];
    });
  }
});

const BOOK_BY_ID = new Map();
const BOOK_BY_TITLE = new Map();

function normTitle(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9а-я]+/gi, " ")
    .trim();
}

BOOK_NAMES.forEach((item) => {
  (item.ids || []).forEach((id) => {
    BOOK_BY_ID.set(id, item);
  });
  ["en", "ru", "fr", "de", "es"].forEach((key) => {
    if (item[key]) {
      BOOK_BY_TITLE.set(normTitle(item[key]), item);
    }
  });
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

const UI_LOCALE = {
  rus: "ru",
  eng: "en",
  fra: "fr",
  ger: "de",
  spa: "es",
};

const TITLE_KEY = {
  ru: "ru",
  en: "en",
  fr: "fr",
  de: "de",
  es: "es",
};

const ABOUT_KEY = {
  ru: "ruAbout",
  fr: "frAbout",
  de: "deAbout",
  es: "esAbout",
};

export function uiLocale(languageFilter) {
  return UI_LOCALE[languageFilter] || "ru";
}

export function setLocale(languageFilter) {
  catalogLang = languageFilter || "";
  locale = uiLocale(languageFilter);
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale;
  }
  return locale;
}

export function currentLocale() {
  return locale;
}

export function displayTitle(book) {
  const hit = lookupBook(book);
  if (!hit) {
    return book.title;
  }
  const key = TITLE_KEY[locale] || "ru";
  if (hit[key]) {
    return hit[key];
  }
  if (locale === "ru") {
    return hit.ru || book.title;
  }
  return hit.en || book.title;
}

export function displayAuthor(book) {
  const hit = lookupBook(book);
  const fallback = book.authors || "";
  if (!hit) {
    return fallback;
  }
  if (locale === "ru") {
    return hit.authorRu || fallback;
  }
  return hit.authorEn || fallback;
}

function hasCyrillic(text) {
  return /[А-Яа-яЁё]/.test(String(text || ""));
}

export function titleIsRussian(book) {
  return hasCyrillic(displayTitle(book));
}

export function displayDescription(book) {
  const hit = lookupBook(book);
  const raw = String(book.description || "").trim();
  if (locale === "en") {
    return raw;
  }
  if (hit) {
    const aboutKey = ABOUT_KEY[locale];
    if (aboutKey && hit[aboutKey]) {
      return hit[aboutKey];
    }
    if (locale === "ru" && hasCyrillic(raw)) {
      return raw;
    }
    return "";
  }
  if (locale === "ru" && !hasCyrillic(raw)) {
    return "";
  }
  return raw;
}

export function emptyDescription() {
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
