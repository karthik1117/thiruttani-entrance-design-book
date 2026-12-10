"use strict";

const library = window.LIBRARY;
const view = document.querySelector("#view");
const searchBox = document.querySelector("#q");
const STATUS = { P: "Passed", N: "Not passed", H: "Held", A: "Attempts", S: "Studies and drawings" };
const SHORT = { P: "passed", N: "not passed", H: "held", A: "attempts", S: "studies" };
const ORDER = ["P", "N", "H", "A", "S"];

function add(parent, tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

const isDrawing = key => library.dims[key][2] === "svg";
const thumbOf = key => isDrawing(key) ? "lib/f/" + key + ".svg" : "lib/t/" + key + ".jpg";
const fullOf = key => "lib/f/" + key + "." + library.dims[key][2];
const link = (...parts) => "#/" + parts.map(encodeURIComponent).join("/");

// Index every design once, with its counts.
const allDesigns = [];
for (const round of library.rounds) {
  round.count = { P: 0, N: 0, H: 0, A: 0, S: 0, all: 0, designs: 0 };
  let tall = 0, total = 0;
  for (const section of round.sections) {
    for (const design of section.designs) {
      design.count = { P: 0, N: 0, H: 0, A: 0, S: 0 };
      for (const item of design.items) {
        design.count[item[1]]++;
        round.count[item[1]]++;
        const [width, height] = library.dims[item[0]];
        total++;
        if (height > width) tall++;
      }
      round.count.all += design.items.length;
      round.count.designs++;
      design.round = round;
      design.section = section.title;
      allDesigns.push(design);
    }
  }
  round.tall = tall > total / 2;
}

function pills(parent, count) {
  const list = add(parent, "ul", undefined, "pills");
  for (const code of ORDER) if (count[code]) add(list, "li", count[code] + " " + SHORT[code], "pill " + code);
  return list;
}

function crumbs(...steps) {
  const list = add(view, "ol", undefined, "crumbs");
  for (const [label, href] of steps) {
    const item = add(list, "li");
    if (href) add(item, "a", label).href = href; else item.textContent = label;
  }
}

function picture(parent, key, alt) {
  const image = add(parent, "img");
  image.loading = "lazy";
  image.decoding = "async";
  image.alt = alt;
  image.src = thumbOf(key);
  return image;
}

function designCard(parent, design, showRound) {
  const card = add(parent, "a", undefined, "card" + (design.round.tall ? " tall" : ""));
  card.href = link(design.round.id, design.id);
  picture(card, design.items[0][0], design.name);
  const body = add(card, "div", undefined, "body");
  add(body, "span", (showRound ? design.round.label + " · " : "") + design.id, "code");
  add(body, "span", design.name, "name");
  pills(body, design.count);
  return card;
}

function showHome() {
  document.title = "Design Library · Thiruttani Entrance";
  add(view, "p", "Thiruttani, Tamil Nadu", "kicker");
  add(view, "h1", "Design library");
  const images = library.rounds.reduce((sum, round) => sum + round.count.all, 0);
  add(view, "p", allDesigns.length + " designs and " + images + " images from " + library.rounds.length + " rounds, newest first. Open a round, then a design, to see every image made for it: the views that passed, the ones that did not, and every attempt.", "lead");
  const grid = add(view, "div", undefined, "cards");
  for (const round of library.rounds) {
    const card = add(grid, "a", undefined, "card round" + (round.tall ? " tall" : ""));
    card.href = link(round.id);
    picture(card, round.sections[0].designs[0].items[0][0], round.label);
    const body = add(card, "div", undefined, "body");
    add(body, "span", round.date, "code");
    add(body, "span", round.label, "name");
    add(body, "span", round.blurb, "meta");
    add(body, "span", round.count.designs + " designs · " + round.count.all + " images", "meta");
  }

  add(view, "h2", "Counts by round");
  add(view, "p", "Each image is counted once, under its round and design.", "section-note");
  const wrap = add(view, "div", undefined, "counts");
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Counts by round");
  const table = add(wrap, "table");
  const head = add(add(table, "thead"), "tr");
  for (const label of ["Round", "Designs", "Passed", "Not passed", "Held", "Attempts", "Studies", "All images"]) add(head, "th", label).scope = "col";
  const body = add(table, "tbody");
  const total = { designs: 0, P: 0, N: 0, H: 0, A: 0, S: 0, all: 0 };
  for (const round of library.rounds) {
    const row = add(body, "tr");
    add(add(row, "td"), "a", round.label).href = link(round.id);
    for (const field of ["designs", "P", "N", "H", "A", "S", "all"]) {
      add(row, "td", round.count[field]);
      total[field] += round.count[field];
    }
  }
  const foot = add(add(table, "tfoot"), "tr");
  add(foot, "td", "Total");
  for (const field of ["designs", "P", "N", "H", "A", "S", "all"]) add(foot, "td", total[field]);
}

function showRound(round) {
  document.title = round.label + " · Design Library";
  crumbs(["All rounds", link()], [round.label]);
  add(view, "p", round.date, "kicker");
  add(view, "h1", round.label);
  add(view, "p", round.blurb, "lead");
  pills(view, round.count);
  if (round.book) add(add(view, "p"), "a", "Open the " + round.bookLabel, "book-link").href = round.book;
  for (const section of round.sections) {
    add(view, "h2", section.title);
    if (section.note) add(view, "p", section.note, "section-note");
    const grid = add(view, "div", undefined, "cards");
    for (const design of section.designs) designCard(grid, design, false);
  }
  const index = library.rounds.indexOf(round), pager = add(view, "nav", undefined, "pager");
  pager.setAttribute("aria-label", "Other rounds");
  const newer = library.rounds[index - 1], older = library.rounds[index + 1];
  if (newer) add(pager, "a", "‹ Newer: " + newer.label).href = link(newer.id); else add(pager, "span");
  if (older) add(pager, "a", "Older: " + older.label + " ›").href = link(older.id);
}

let shown = [];

function showDesign(round, design, filter) {
  document.title = design.id + " " + design.name + " · " + round.label;
  crumbs(["All rounds", link()], [round.label, link(round.id)], [design.id + " · " + design.name]);
  add(view, "p", round.label + " · " + design.section, "kicker");
  add(view, "h1", design.name);
  if (design.note) add(view, "p", design.note, "lead");

  const filters = add(view, "div", undefined, "filters");
  filters.setAttribute("role", "group");
  filters.setAttribute("aria-label", "Show");
  const choices = [["", "All " + design.items.length], ...ORDER.filter(code => design.count[code]).map(code => [code, STATUS[code] + " " + design.count[code]])];
  if (!design.count[filter]) filter = "";
  for (const [code, label] of choices) {
    const button = add(filters, "button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(code === filter));
    button.addEventListener("click", () => { location.hash = code ? link(round.id, design.id, code) : link(round.id, design.id); });
  }

  shown = [];
  for (const code of ORDER) {
    if (!design.count[code] || (filter && filter !== code)) continue;
    const group = add(view, "section", undefined, "group");
    const title = add(group, "h2", STATUS[code] + " ");
    add(title, "small", String(design.count[code]));
    const grid = add(group, "div", undefined, "shots" + (round.tall ? " tall" : ""));
    for (const item of design.items) {
      if (item[1] !== code) continue;
      const [key, , label, file, note] = item, index = shown.length;
      shown.push({ item, design, round });
      const figure = add(grid, "figure", undefined, "shot");
      const button = add(figure, "button");
      button.type = "button";
      button.setAttribute("aria-label", "Enlarge: " + label);
      const image = picture(button, key, design.name + " · " + label);
      button.addEventListener("click", () => openViewer(index));
      const caption = add(figure, "figcaption", label);
      if (note && code !== "A") add(caption, "span", note, "flaw");
      add(caption, "span", file, "file");
    }
  }

  const list = allDesigns.filter(other => other.round === round), index = list.indexOf(design), pager = add(view, "nav", undefined, "pager");
  pager.setAttribute("aria-label", "Other designs in this round");
  if (list[index - 1]) add(pager, "a", "‹ " + list[index - 1].id + " · " + list[index - 1].name).href = link(round.id, list[index - 1].id); else add(pager, "span");
  if (list[index + 1]) add(pager, "a", list[index + 1].id + " · " + list[index + 1].name + " ›").href = link(round.id, list[index + 1].id);
}

function showSearch(term) {
  document.title = "Search · Design Library";
  crumbs(["All rounds", link()], ["Search"]);
  add(view, "h1", "Search");
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = allDesigns.filter(design => {
    const text = (design.id + " " + design.name + " " + design.section + " " + design.round.label + " " + design.note).toLowerCase();
    return words.every(word => text.includes(word));
  });
  add(view, "p", hits.length + (hits.length === 1 ? " design matches “" : " designs match “") + term + "”.", "lead");
  if (!hits.length) return add(view, "p", "Try a design code such as N05 or R04, a name such as Kovil, or a theme such as Chettinad.", "empty");
  const grid = add(view, "div", undefined, "cards");
  for (const design of hits) designCard(grid, design, true);
}

// ----- viewer -----
const viewer = document.querySelector("#viewer");
const viewerImage = document.querySelector("#viewer-image");
let current = 0;

function paintViewer() {
  const { item, design, round } = shown[current];
  const [key, code, label, file, note, also] = item;
  viewerImage.onerror = () => { viewerImage.onerror = null; viewerImage.src = thumbOf(key); };
  viewerImage.src = fullOf(key);
  viewerImage.alt = design.name + " · " + label;
  document.querySelector("#viewer-title").textContent = design.id + " · " + design.name + " · " + label + "  (" + (current + 1) + " of " + shown.length + ")";
  document.querySelector("#viewer-note").textContent = (code === "A" ? "Attempt" : STATUS[code]) + (note ? " · " + note : "");
  const fileLine = document.querySelector("#viewer-file");
  fileLine.replaceChildren();
  add(fileLine, "span", round.label + " · " + file + (also ? " · also saved as " + also : "") + " · ");
  const open = add(fileLine, "a", "Open image");
  open.href = fullOf(key);
  open.target = "_blank";
  open.rel = "noopener";
}

function openViewer(index) {
  current = index;
  paintViewer();
  if (!viewer.open) viewer.showModal();
}

function step(change) {
  current = (current + change + shown.length) % shown.length;
  paintViewer();
}

document.querySelector("#viewer-close").addEventListener("click", () => viewer.close());
document.querySelector("#viewer-prev").addEventListener("click", () => step(-1));
document.querySelector("#viewer-next").addEventListener("click", () => step(1));
viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});

// ----- routes: #/ · #/V11 · #/V11/N05 · #/V11/N05/P · #/search/term -----
function route() {
  if (viewer.open) viewer.close();
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  view.replaceChildren();
  shown = [];
  if (parts[0] === "search" && parts[1]) {
    if (document.activeElement !== searchBox) searchBox.value = parts[1];
    showSearch(parts[1]);
  } else {
    const round = library.rounds.find(item => item.id === parts[0]);
    const design = round && parts[1] && allDesigns.find(item => item.round === round && item.id === parts[1]);
    if (design) showDesign(round, design, parts[2] ?? "");
    else if (round) showRound(round);
    else showHome();
  }
  if (document.activeElement !== searchBox) window.scrollTo(0, 0);
}

let typing;
searchBox.addEventListener("input", () => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    const term = searchBox.value.trim();
    location.hash = term ? link("search", term) : link();
  }, 220);
});
document.querySelector("#search").addEventListener("submit", event => event.preventDefault());
window.addEventListener("hashchange", route);
route();
