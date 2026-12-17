"use strict";

const designs = window.V11_RENDERS;
const favourites = window.V11_TRADES;
const archive = window.V11_ARCHIVE;
const original = document.body.dataset.original || "../refs/owner_refs/05_original_angle_from_left_road.png";

function add(parent, tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

function photo(parent, src, alt, lazy = false) {
  const node = add(parent, "img");
  node.src = src;
  node.alt = alt;
  node.decoding = "async";
  if (lazy) node.loading = "lazy";
  return node;
}

function review(parent, design) {
  const details = add(parent, "details");
  add(details, "summary", "Review notes");
  add(details, "p", design.verdict + " · " + design.flaw);
}

function showFavourite(id, data) {
  const card = add(document.querySelector("#favourite-cards"), "article", undefined, "favourite");
  const comparison = add(card, "div", undefined, "compare");
  const hero = designs.find(view => view.slot === id + "_ROAD_LEFT_DUSK");
  const after = photo(comparison, hero.file, data.name + " at dusk");
  photo(comparison, original, "Original site from road left").className = "before";
  const divider = add(comparison, "div", undefined, "divider");
  divider.setAttribute("aria-hidden", "true");
  add(card, "h3", data.name);
  add(card, "p", data.idea);
  const controls = add(card, "div", undefined, "controls");
  controls.setAttribute("aria-label", data.name + " lighting");
  const modes = {Day: ["GOLDEN"], Dusk: ["ROAD_LEFT_DUSK"], Night: ["NIGHT_FULL"], Rain: ["AFTER_RAIN", "MONSOON"]};
  for (const [label, slots] of Object.entries(modes)) {
    const design = slots.map(slot => designs.find(item => item.slot === id + "_" + slot && item.verdict === "Passed")).find(Boolean);
    if (!design) continue;
    const button = add(controls, "button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(label === "Dusk"));
    button.addEventListener("click", () => {
      after.src = design.file;
      after.alt = data.name + " · " + design.view;
      for (const mode of controls.children) mode.setAttribute("aria-pressed", String(mode === button));
    });
  }
  const range = add(card, "label", undefined, "range");
  add(range, "span", "Before");
  const slider = add(range, "input");
  slider.type = "range";
  slider.min = 0;
  slider.max = 100;
  slider.value = 100;
  slider.setAttribute("aria-label", "Reveal original site for " + data.name);
  slider.addEventListener("input", () => comparison.style.setProperty("--split", (100 - Number(slider.value)) + "%"));
  add(range, "span", "After");
  review(card, hero);
}

function showLightingPlan(parent, id, data) {
  const lighting = add(parent, "section", undefined, "lighting-plan");
  const title = add(lighting, "h4", "Lighting plan");
  title.id = "lighting-" + id.toLowerCase();
  lighting.setAttribute("aria-labelledby", title.id);

  const drawing = add(lighting, "a", undefined, "lighting-drawing");
  drawing.href = "lighting/" + id + ".svg";
  photo(drawing, drawing.href, data.name + " front elevation with numbered fitting locations");

  const switches = add(lighting, "ul", undefined, "lighting-switches");
  const circuits = [
    ["night", "All-night", "4–6, 8 · dusk to dawn"],
    ["evening", "Evening", "1–3, 7, 9–14 · adds the wall and approach lights"],
    ["festive", "Festive", "15 · adds the seat wash"]
  ];
  for (const [key, name, note] of circuits) {
    const item = add(switches, "li", undefined, key);
    add(item, "strong", name);
    add(item, "span", note);
  }
  add(lighting, "p", "On festival nights, add hand-lit clay lamps on the coping and seat and keep the walking strip clear.", "small");

  const tableWrap = add(lighting, "div", undefined, "lighting-schedule");
  tableWrap.tabIndex = 0;
  tableWrap.setAttribute("role", "region");
  tableWrap.setAttribute("aria-label", data.name + " fixture schedule");
  const table = add(tableWrap, "table");
  add(table, "caption", "Fixture schedule");
  const head = add(add(table, "thead"), "tr");
  for (const label of ["No.", "Fitting", "Mounting position and height", "Power", "CCT", "Beam", "Rating", "Qty", "Price estimate"]) {
    add(head, "th", label).scope = "col";
  }
  const body = add(table, "tbody");
  const fixtures = [
    ["1–3, 7", "Deep-recessed spot", "Existing canopy points over both left bays and right end. Approx. 2.65–2.9 m above landing.", "4–7 W", "3000 K", "40° at 1–2, 25° at 3 and 7", "IP65", "4", "₹800–₹2,000 ea."],
    ["4–6", "Deep-recessed spot", "Three existing canopy points over the gate. Approx. 2.65–2.9 m above landing.", "4–7 W", "3000 K", "40° down", "IP65", "3", "₹800–₹2,000 ea."],
    ["8–10", "Recessed hooded marker", "Fixed right jamb at the wicket, then mid-ramp and near the road on the fixed wall edge. 150–250 mm above adjacent paving.", "1–3 W", "2700 K", "40° asymmetric across path", "IP67", "3", "₹600–₹1,500 ea."],
    ["11–13", "Slim black up/down cylinder", "Road faces of L and R, plus one on the right boundary. 1.55–1.70 m above adjacent finished paving.", "4–6 W", "2700 K", "15–20° up/down", "IP65", "3", "₹1,000–₹2,500 ea."],
    ["14", data.feature, data.featureMount, "4–7 W/m", "2700 K", data.featureBeam, "IP67", data.qty, data.price],
    ["15", "Recessed hooded marker", "Front face of the seat plinth, 150–250 mm above paving.", "1–3 W", "2700 K", "40° asymmetric down", "IP67", "1", "₹600–₹1,500 ea."]
  ];
  for (const [numbers, ...fixture] of fixtures) {
    const row = add(body, "tr");
    add(row, "th", numbers).scope = "row";
    for (const cell of fixture) add(row, "td", cell);
  }
  add(lighting, "p", "Verify the seven existing cutouts from below and keep them in place. Check all heights from finished paving and confirm a vertical wall face at each marker. Keep the track, walking width and scooter bay clear, and test glare on wet stone before setting the aim.", "small");
}

function showTrade(id, data) {
  const trade = add(document.querySelector("#trade-cards"), "article", undefined, "trade");
  const notes = add(trade, "div", undefined, "trade-notes");
  add(notes, "h3", data.name);
  const duties = add(notes, "dl");
  for (const [title, field] of Object.entries({Mason:"mason", Painter:"painter", "Gate fabricator":"fabricator", Electrician:"electrician"})) {
    add(duties, "dt", title);
    add(duties, "dd", data[field]);
  }
  add(notes, "h4", "Paint palette");
  const colours = add(notes, "ul");
  for (const colour of data.paint) add(colours, "li", colour);
  showLightingPlan(trade, id, data);
}

for (const [id, data] of Object.entries(favourites)) {
  showFavourite(id, data);
  showTrade(id, data);
}

const conceptSelect = document.querySelector("#concept-select");
const studyGrid = document.querySelector("#study-grid");
const concepts = new Map(designs.map(item => [item.slot.split("_")[0], item.concept]));
const ranked = [...Object.keys(favourites), ...[...concepts.keys()].filter(id => !(id in favourites))];
for (const id of ranked) add(conceptSelect, "option", concepts.get(id)).value = id;

function updateStudies() {
  studyGrid.replaceChildren();
  const items = designs.filter(item => item.slot.startsWith(conceptSelect.value + "_"));
  const first = items.find(item => item.slot.endsWith("_ROAD_LEFT_DUSK"));
  if (first) items.unshift(...items.splice(items.indexOf(first), 1));
  for (const item of items) {
    const figure = add(studyGrid, "figure");
    const link = add(figure, "a");
    link.href = item.file;
    photo(link, item.file, item.concept + " · " + item.view, true);
    const caption = add(figure, "figcaption", item.view);
    review(caption, item);
  }
}

conceptSelect.addEventListener("change", updateStudies);
updateStudies();

const theme = document.querySelector("#archive-theme");
const archiveGrid = document.querySelector("#archive-grid");
const archiveCount = document.querySelector("#archive-count");
for (const name of [...new Set(archive.map(item => item.theme))].sort()) add(theme, "option", name).value = name;

function updateArchive() {
  archiveGrid.replaceChildren();
  const items = archive.filter(item => !theme.value || item.theme === theme.value);
  archiveCount.textContent = items.length + " designs";
  for (const item of items) {
    const figure = add(archiveGrid, "figure");
    photo(figure, item.file, item.name, true);
    add(figure, "figcaption", item.name);
  }
}

theme.addEventListener("change", updateArchive);
updateArchive();
