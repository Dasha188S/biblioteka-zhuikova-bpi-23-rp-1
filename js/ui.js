/*
  Интерфейс собирается через createElement и textContent.
  Названия книг и описания с сервера не вставляются как HTML.
*/

import { coverSources } from "./api.js";

export const STATUS_LABEL = {
  want: "Хочу прочитать",
  reading: "Читаю",
  done: "Прочитано",
};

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
  return book.authors || "Автор не указан";
}

function yearOf(book) {
  return book.year ? String(book.year) : "год не указан";
}

function makeCover(book, size) {
  const wrap = el("div", "cover");
  const sources = coverSources(book.coverId, size);
  if (!sources.length) {
    wrap.append(el("span", "cover-fallback", (book.title || "?").slice(0, 1)));
    return wrap;
  }
  const img = document.createElement("img");
  img.alt = book.title;
  img.referrerPolicy = "no-referrer";
  let index = 0;
  img.src = sources[0];
  img.addEventListener("error", () => {
    index += 1;
    if (index < sources.length) {
      img.src = sources[index];
      return;
    }
    wrap.replaceChildren(el("span", "cover-fallback", (book.title || "?").slice(0, 1)));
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
  link.textContent = "Открыть на Open Library";
  return link;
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
    body.append(el("h3", "", book.title));
    body.append(el("p", "by", authorsOf(book)));
    body.append(el("p", "muted", yearOf(book) + " · изданий: " + book.editions));
    const actions = el("div", "actions");
    actions.append(makeButton("open", book.id, "Открыть", ""));
    actions.append(makeButton("save", book.id, "На полку", "ghost"));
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
  body.append(el("p", "eyebrow", "Карточка издания"));
  body.append(el("h2", "", work.title));
  body.append(el("p", "by", authorsOf(work)));

  const facts = el("ul", "facts");
  [
    "Первая публикация: " + yearOf(work),
    work.pages ? "Страниц: " + work.pages : "Число страниц не указано",
    typeof work.editions === "number"
      ? "Изданий в каталоге: " + work.editions
      : "Число изданий не указано",
    onShelf ? "Уже на полке: " + STATUS_LABEL[onShelf.status] : "На полке пока нет",
  ].forEach((line) => {
    facts.append(el("li", "", line));
  });
  body.append(facts);

  const about = el("div", "about");
  about.append(el("h3", "", "О книге"));
  if (work.description) {
    work.description.split(/\n{2,}/).forEach((part) => {
      const p = el("p", "", part.trim());
      if (p.textContent) {
        about.append(p);
      }
    });
  } else {
    about.append(el("p", "muted", "Описание в каталоге не найдено."));
  }
  body.append(about);

  if (work.subjects.length > 0) {
    const tags = el("div", "tags");
    work.subjects.forEach((subject) => {
      tags.append(el("span", "tag", subject));
    });
    body.append(tags);
  }

  const actions = el("div", "actions");
  if (onShelf) {
    const select = document.createElement("select");
    select.dataset.action = "status";
    select.dataset.id = work.id;
    Object.keys(STATUS_LABEL).forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = STATUS_LABEL[key];
      if (key === onShelf.status) {
        option.selected = true;
      }
      select.append(option);
    });
    actions.append(select);
    actions.append(makeButton("remove", work.id, "Убрать с полки", "ghost"));
  } else {
    actions.append(makeButton("save", work.id, "Добавить на полку", ""));
  }
  if (work.id && work.id.indexOf("/works/OL") === 0) {
    actions.append(makeOpenLibraryLink(work.id));
  }
  body.append(actions);
  body.append(
    el(
      "p",
      "muted",
      "Полный текст в этом приложении не открывается. На Open Library у части книг есть Read или Borrow."
    )
  );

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
    body.append(el("h3", "", book.title));
    body.append(el("p", "by", authorsOf(book)));
    body.append(el("p", "muted", yearOf(book) + " · " + STATUS_LABEL[book.status]));

    const select = document.createElement("select");
    select.dataset.action = "status";
    select.dataset.id = book.id;
    Object.keys(STATUS_LABEL).forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = STATUS_LABEL[key];
      if (key === book.status) {
        option.selected = true;
      }
      select.append(option);
    });

    const actions = el("div", "actions");
    actions.append(makeButton("open", book.id, "Открыть", ""));
    actions.append(select);
    actions.append(makeButton("remove", book.id, "Убрать", "ghost"));
    body.append(actions);
    card.append(body);
    root.append(card);
  });
}
