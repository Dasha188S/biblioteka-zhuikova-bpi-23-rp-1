/*
  Интерфейс собирается через createElement и textContent.
  Названия книг и описания с сервера не вставляются как HTML.
*/

import { coverSources } from "./api.js?v=10";
import { displayAuthor, displayTitle, t } from "./i18n.js?v=10";

const STATUS_KEYS = ["want", "reading", "done"];

function statusLabel(key) {
  if (key === "want") {
    return t("statusWant");
  }
  if (key === "reading") {
    return t("statusReading");
  }
  return t("statusDone");
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text) {
    node.textContent = text;
  }
  return node;
}

function authorsOf(book) {
  return displayAuthor(book) || t("authorUnknown");
}

function titleOf(book) {
  return displayTitle(book) || book.title;
}

function yearOf(book) {
  return book.year ? String(book.year) : t("yearUnknown");
}

function makeCover(book, size) {
  const wrap = el("div", "cover");
  const sources = coverSources(book.coverId, size);
  if (!sources.length) {
    wrap.append(el("span", "cover-fallback", (titleOf(book) || "?").slice(0, 1)));
    return wrap;
  }
  const img = document.createElement("img");
  img.alt = titleOf(book);
  img.referrerPolicy = "no-referrer";
  let index = 0;
  img.src = sources[0];
  img.addEventListener("error", () => {
    index += 1;
    if (index < sources.length) {
      img.src = sources[index];
      return;
    }
    wrap.replaceChildren(el("span", "cover-fallback", (titleOf(book) || "?").slice(0, 1)));
  });
  wrap.append(img);
  return wrap;
}

function makeButton(action, id, text, className) {
  const button = el("button", className || "", text);
  button.type = "button";
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
}

function makeOpenLibraryLink(id) {
  const link = document.createElement("a");
  link.className = "ghost lib-link";
  link.href = "https://openlibrary.org" + id;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = t("openOL");
  return link;
}

function makeStatusSelect(id, current) {
  const select = document.createElement("select");
  select.dataset.action = "status";
  select.dataset.id = id;
  STATUS_KEYS.forEach((key) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = statusLabel(key);
    if (key === current) {
      option.selected = true;
    }
    select.append(option);
  });
  return select;
}

function aboutText(work) {
  if (work.local) {
    return t("extraArdenAbout");
  }
  return work.description || "";
}

export function showMessage(box, text, kind) {
  box.replaceChildren();
  box.className = "messages " + kind;
  if (!text) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  box.append(el("p", "", text));
}

export function setShelfCount(badge, count) {
  badge.textContent = String(count);
}

export function renderChips(root, chips) {
  root.replaceChildren();
  chips.forEach((chip) => {
    const button = el("button", "chip", chip.label);
    button.type = "button";
    button.dataset.chip = chip.query;
    root.append(button);
  });
}

export function renderCatalog(root, books, emptyText) {
  root.replaceChildren();
  if (books.length === 0) {
    root.append(el("p", "empty", emptyText));
    return;
  }
  books.forEach((book) => {
    const card = el("article", "card");
    card.append(makeCover(book, "M"));
    const body = el("div", "card-body");
    body.append(el("h3", "", titleOf(book)));
    body.append(el("p", "by", authorsOf(book)));
    body.append(el("p", "muted", t("editionsLine", { year: yearOf(book), n: book.editions })));
    const actions = el("div", "actions");
    actions.append(makeButton("open", book.id, t("open"), ""));
    actions.append(makeButton("save", book.id, t("onShelf"), "ghost"));
    body.append(actions);
    card.append(body);
    root.append(card);
  });
}

export function renderDetail(root, work, onShelf) {
  root.replaceChildren();
  const layout = el("article", "detail");
  layout.append(makeCover(work, "L"));

  const body = el("div", "detail-body");
  body.append(el("p", "eyebrow", t("cardEyebrow")));
  body.append(el("h2", "", titleOf(work)));
  body.append(el("p", "by", authorsOf(work)));

  const facts = el("ul", "facts");
  [
    t("firstPublished", { year: yearOf(work) }),
    work.pages ? t("pages", { n: work.pages }) : t("pagesUnknown"),
    typeof work.editions === "number"
      ? t("editionsInCatalog", { n: work.editions })
      : t("editionsUnknown"),
    onShelf ? t("alreadyShelf", { status: statusLabel(onShelf.status) }) : t("notOnShelf"),
  ].forEach((line) => {
    facts.append(el("li", "", line));
  });
  body.append(facts);

  const about = el("div", "about");
  about.append(el("h3", "", t("about")));
  const description = aboutText(work);
  if (description) {
    description.split(/\n{2,}/).forEach((part) => {
      const p = el("p", "", part.trim());
      if (p.textContent) {
        about.append(p);
      }
    });
  } else {
    about.append(el("p", "muted", t("noDescription")));
  }
  body.append(about);

  if (work.subjects && work.subjects.length > 0) {
    const tags = el("div", "tags");
    work.subjects.forEach((subject) => {
      tags.append(el("span", "tag", subject));
    });
    body.append(tags);
  }

  const actions = el("div", "actions");
  if (onShelf) {
    actions.append(makeStatusSelect(work.id, onShelf.status));
    actions.append(makeButton("remove", work.id, t("removeShelf"), "ghost"));
  } else {
    actions.append(makeButton("save", work.id, t("addShelf"), ""));
  }
  if (work.id && work.id.indexOf("/works/OL") === 0) {
    actions.append(makeOpenLibraryLink(work.id));
  }
  body.append(actions);

  layout.append(body);
  root.append(layout);
}

export function renderShelf(root, books, emptyText) {
  root.replaceChildren();
  if (books.length === 0) {
    root.append(el("p", "empty", emptyText));
    return;
  }
  books.forEach((book) => {
    const card = el("article", "card");
    card.append(makeCover(book, "M"));
    const body = el("div", "card-body");
    body.append(el("h3", "", titleOf(book)));
    body.append(el("p", "by", authorsOf(book)));
    body.append(el("p", "muted", yearOf(book) + " · " + statusLabel(book.status)));

    const actions = el("div", "actions");
    actions.append(makeButton("open", book.id, t("open"), ""));
    actions.append(makeStatusSelect(book.id, book.status));
    actions.append(makeButton("remove", book.id, t("remove"), "ghost"));
    body.append(actions);
    card.append(body);
    root.append(card);
  });
}
