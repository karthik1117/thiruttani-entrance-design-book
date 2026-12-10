(() => {
  "use strict";

  const book = window.DESIGN_BOOK;
  const gallery = window.V10_GALLERY;
  const views = new Map(gallery.map(view => [view.slot, view]));
  const concepts = new Map(book.concepts.map(concept => [concept.id, concept]));
  const $ = id => document.getElementById(id);

  function escape(text) {
    return String(text).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  const tamil = value => `<span class="ta" lang="ta">${escape(value)}</span>`;
  const byVerdict = items => [...items.filter(view => view.verdict === "PASS"), ...items.filter(view => view.verdict === "NOT")];
  const viewName = view => `${view.concept} · ${view.title}`;

  function readSetting(key, fallback) {
    try { return JSON.parse(localStorage.getItem("veranda-v10-" + key)) ?? fallback; }
    catch { return fallback; }
  }

  function saveSetting(key, value) {
    try { localStorage.setItem("veranda-v10-" + key, JSON.stringify(value)); }
    catch { /* The controls still work with storage disabled. */ }
  }

  const languages = document.querySelectorAll("[data-lang]");
  function setLanguage(language) {
    document.body.classList.toggle("lang-ta", language === "ta");
    languages.forEach(button => button.setAttribute("aria-pressed", button.dataset.lang === language));
    saveSetting("language", language);
  }
  languages.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  setLanguage(readSetting("language", "en"));

  function verdict(view) {
    const passed = view.verdict === "PASS";
    const label = passed ? "✅ Passed" : "⚠ Not passed";
    return `<span class="status ${passed ? "pass" : "not"}" data-slot="${view.slot}" data-score="${view.score}" data-verdict="${view.verdict}">${label} · ${view.score}/100</span>`;
  }

  function reviewMarkup(view, expanded = false) {
    const hardFails = view.hardFails.length
      ? `<ul class="small muted">${view.hardFails.map(({ gate, reason }) => `<li><strong>${escape(gate)} hard fail</strong> · ${escape(reason)}</li>`).join("")}</ul>`
      : "";
    const notes = `<p class="fix"><strong>Astra’s fix</strong> · ${escape(view.fix)}</p>${hardFails}<p class="note">Review · ${escape(view.review.split("/").at(-1))}</p>`;
    return `<p class="flaw"><strong>Worst visible flaw</strong> · ${escape(view.flaw)}</p>`
      + (expanded ? notes : `<details class="notes"><summary>Astra’s fix &amp; review details</summary>${notes}</details>`);
  }

  function imageMarkup(view, eager = false) {
    return `<img src="${escape(view.image)}" alt="${escape(viewName(view))}"${eager ? "" : ' loading="lazy"'}>`;
  }

  function stage(view, eager = false) {
    return `<button type="button" class="stage" data-open="${view.slot}" aria-label="Enlarge ${escape(viewName(view))}">${imageMarkup(view, eager)}</button>`;
  }

  function specs(rows) {
    return `<dl class="spec-list">${rows.map(([label, text]) => `<div><dt>${escape(label)}</dt><dd>${escape(text)}</dd></div>`).join("")}</dl>`;
  }

  function setImage(image, view) {
    image.src = view.image;
    image.alt = viewName(view);
  }

  function markPressed(container, selector, chosenValue, attr) {
    container.querySelectorAll(selector).forEach(button => {
      button.setAttribute("aria-pressed", button.dataset[attr] === String(chosenValue));
    });
  }

  // A single keyboard-accessible lightbox serves all of the image studies.
  const lightbox = $("lightbox");
  const lightboxList = byVerdict(gallery);
  let lightboxIndex = 0;
  function setZoom(zoom) {
    $("lb-stage").classList.toggle("zoomed", zoom);
    $("lb-zoom").setAttribute("aria-pressed", zoom);
    $("lb-stage").scrollTo(0, 0);
  }

  function renderLightbox() {
    const view = lightboxList[lightboxIndex];
    setZoom(false);
    setImage($("lb-image"), view);
    $("lb-caption").innerHTML = `<div class="figure-label"><h3 id="lightbox-title">${escape(viewName(view))}</h3>${verdict(view)}</div>${reviewMarkup(view, true)}`;
  }

  function moveLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + lightboxList.length) % lightboxList.length;
    renderLightbox();
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-open]");
    if (!trigger) return;
    lightboxIndex = lightboxList.indexOf(views.get(trigger.dataset.open));
    renderLightbox();
    lightbox.showModal();
    $("lb-close").focus();
  });
  $("lb-close").addEventListener("click", () => lightbox.close());
  $("lb-prev").addEventListener("click", () => moveLightbox(-1));
  $("lb-next").addEventListener("click", () => moveLightbox(1));
  function toggleZoom() { setZoom(!$("lb-stage").classList.contains("zoomed")); }
  $("lb-zoom").addEventListener("click", toggleZoom);
  $("lb-image").addEventListener("click", toggleZoom);
  lightbox.addEventListener("keydown", event => {
    if ($("lb-stage").classList.contains("zoomed")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveLightbox(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  $("hero-picks").innerHTML = book.hero.map(id => {
    const concept = concepts.get(id);
    const view = views.get(concept.hero);
    return `<button type="button" class="hero-pick" data-feature="${id}" aria-pressed="false">
      <img src="${escape(view.image)}" alt="" loading="lazy">
      <span><span class="eyebrow">${id}</span><strong>${escape(concept.title)}</strong><small>${escape(view.title)}</small></span>
    </button>`;
  }).join("");

  function setHero(id) {
    const concept = concepts.get(id);
    const view = views.get(concept.hero);
    setImage($("hero-image"), view);
    $("hero-open").dataset.open = view.slot;
    $("hero-caption").innerHTML = `<div class="figure-label"><h3>${escape(concept.title)}${tamil(concept.ta)}</h3>${verdict(view)}</div>
      <p class="small muted">${escape(viewName(view))}</p><a class="hero-link small" href="#${id}">Open concept</a>`;
    markPressed($("hero-picks"), "button", id, "feature");
  }
  $("hero-picks").addEventListener("click", event => {
    const trigger = event.target.closest("[data-feature]");
    if (trigger) setHero(trigger.dataset.feature);
  });
  setHero(book.hero[0]);

  function card(view) {
    return `<article class="review-card">${stage(view)}<div class="card-info">
      <div class="figure-label"><h4>${escape(viewName(view))}</h4>${verdict(view)}</div>${reviewMarkup(view)}
    </div></article>`;
  }

  function conceptArticle(concept) {
    const conceptViews = gallery.filter(view => view.concept === concept.id);
    const passed = conceptViews.filter(view => view.verdict === "PASS");
    const failed = conceptViews.filter(view => view.verdict === "NOT");
    const group = (items, title, className) => items.length
      ? `<h4 class="group-heading ${className}">${title}</h4><div class="cards">${items.map(card).join("")}</div>`
      : "";
    const shopping = [
      ...concept.materials,
      ["Common supplies", book.sharedMaterials],
      ["Concept lighting", concept.lights],
      ["Common lighting", book.sharedLights],
      ["Stone layouts", book.patterns]
    ];
    return `<article class="concept" id="${concept.id}">
      <div class="eyebrow">${concept.id}</div><h3>${escape(concept.title)}${tamil(concept.ta)}</h3><p class="muted">${escape(concept.intro)}</p>
      ${group(passed, "Passed views", "pass") || '<p class="small muted">No views passed in this round.</p>'}
      ${group(failed, "⚠ Not passed", "not")}
      <details class="shopping">
        <summary>Materials &amp; lights shopping list${tamil("பொருட்கள் மற்றும் விளக்குகள் பட்டியல்")}</summary>
        ${specs(shopping)}
        <h4>Build step${tamil("கட்டுமான முறை")}</h4><p class="muted">${escape(concept.build)}${tamil(concept.buildTa)}</p>
      </details>
    </article>`;
  }

  $("publish").textContent = book.publish;
  $("concept-links").innerHTML = book.concepts.map(concept => `<a href="#${concept.id}">${concept.id} · ${escape(concept.title)}</a>`).join("");
  $("concept-list").innerHTML = book.concepts.map(conceptArticle).join("");
  $("courtyard-list").innerHTML = byVerdict(gallery.filter(view => view.group === "Courtyard")).map(card).join("");
  $("detail-list").innerHTML = byVerdict(gallery.filter(view => view.group === "Detail")).map(card).join("");

  for (const [id, slots] of Object.entries(book.seasons)) {
    const concept = concepts.get(id);
    const panel = document.createElement("article");
    panel.className = "panel";
    panel.innerHTML = `<h3>${id} · ${escape(concept.title)}${tamil(concept.ta)}</h3>
      <div class="season-image"></div>
      <label class="range no-print" for="moment-${id}">Time or season<input type="range" id="moment-${id}" min="0" max="${slots.length - 1}" step="1" value="0"></label>
      <div class="moment-picks no-print" role="group" aria-label="${id} moments">
        ${book.moments.map(([name], index) => `<button class="btn" type="button" data-moment="${index}" aria-pressed="false">${escape(name)}</button>`).join("")}
      </div>
      <div class="study-meta" aria-live="polite"></div>`;
    $("season-list").append(panel);

    const input = $("moment-" + id);
    function setMoment(index) {
      const [name, circuits, brief] = book.moments[index];
      const view = views.get(slots[index]);
      input.value = index;
      input.setAttribute("aria-valuetext", name);
      panel.querySelector(".season-image").innerHTML = stage(view);
      panel.querySelector(".study-meta").innerHTML = `<div class="figure-label"><h4>${escape(name)}</h4>${verdict(view)}</div>
        <p class="note"><strong>${escape(circuits)}</strong> · ${escape(brief)}</p>${reviewMarkup(view)}`;
      markPressed(panel, "[data-moment]", index, "moment");
    }
    input.addEventListener("input", () => setMoment(Number(input.value)));
    panel.querySelectorAll("[data-moment]").forEach(button => {
      button.addEventListener("click", () => setMoment(Number(button.dataset.moment)));
    });
    setMoment(0);
  }

  const leftSelect = $("compare-left");
  const rightSelect = $("compare-right");
  const wipeInput = $("wipe-range");
  let isWipe = true;
  const schemeOptions = book.schemes.map(scheme => `<option value="${scheme.id}">${escape(scheme.id + " · " + scheme.short)}</option>`).join("");
  leftSelect.innerHTML = rightSelect.innerHTML = schemeOptions;
  leftSelect.value = "L-A";
  rightSelect.value = "L-C";

  function setWipe() {
    $("compare-visual").style.setProperty("--p", wipeInput.value + "%");
  }

  function renderComparison() {
    const pair = [leftSelect.value, rightSelect.value].map(id => book.schemes.find(scheme => scheme.id === id));
    const [left, right] = pair.map(scheme => views.get(scheme.slot));
    $("compare-wipe").setAttribute("aria-pressed", isWipe);
    $("compare-side").setAttribute("aria-pressed", !isWipe);
    $("wipe-label").hidden = !isWipe;
    $("compare-visual").innerHTML = isWipe
      ? `<div class="wipe">${imageMarkup(right)}${imageMarkup(left).replace("<img ", '<img class="wa" ')}
         <span class="wipe-tag left" aria-hidden="true">${pair[0].id}</span><span class="wipe-tag right" aria-hidden="true">${pair[1].id}</span>
         <div class="wh" aria-hidden="true"><span>↔</span></div></div>
         <div class="controls no-print"><button type="button" class="btn" data-open="${left.slot}">Enlarge left</button>
         <button type="button" class="btn" data-open="${right.slot}">Enlarge right</button></div>`
      : `<div class="cs-split">${stage(left)}${stage(right)}</div>`;
    $("compare-captions").innerHTML = pair.map((scheme, index) => {
      const view = views.get(scheme.slot);
      return `<div class="panel study-meta"><div class="figure-label"><h4>${index === 0 ? "Left" : "Right"} · ${escape(scheme.id)}</h4>${verdict(view)}</div>
        <p><strong>${escape(scheme.title)}</strong></p><p class="note">${escape(scheme.fixtures)} ${escape(scheme.effect)}</p>
        ${reviewMarkup(view)}</div>`;
    }).join("");

    const surface = $("compare-visual").querySelector(".wipe");
    if (!surface) return;
    const setFromPointer = event => {
      const bounds = surface.getBoundingClientRect();
      wipeInput.value = Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100));
      setWipe();
    };
    surface.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      surface.setPointerCapture(event.pointerId);
      setFromPointer(event);
    });
    surface.addEventListener("pointermove", event => {
      if (surface.hasPointerCapture(event.pointerId)) setFromPointer(event);
    });
  }

  wipeInput.addEventListener("input", setWipe);
  leftSelect.addEventListener("change", renderComparison);
  rightSelect.addEventListener("change", renderComparison);
  $("compare-wipe").addEventListener("click", () => { isWipe = true; renderComparison(); });
  $("compare-side").addEventListener("click", () => { isWipe = false; renderComparison(); });
  $("compare-swap").addEventListener("click", () => {
    [leftSelect.value, rightSelect.value] = [rightSelect.value, leftSelect.value];
    renderComparison();
  });
  setWipe();
  renderComparison();
  $("circuit-panel").innerHTML = `<h3>Lighting circuits${tamil("விளக்கு சுற்றுகள்")}</h3>
    <p class="note">Shared dusk comparison · A and B on, C off. A uses one 25° micro-spot above the right-stub plaque. The temporary warehouse sconce stays off.</p>
    ${specs(book.circuits)}`;
  $("fixture-list").innerHTML = specs(book.fixtures.map(([id, name, rating, notes]) => [`Type ${id} · ${name}`, `${rating}. ${notes}`]));

  // The markers use the displayed image proportions, including the wider inside view.
  let mapIndex = 0;
  $("anat-choices").innerHTML = book.anatomy.map((map, index) =>
    `<button class="btn" type="button" data-map="${index}">${escape(map.name)}</button>`
  ).join("");
  function setPin(pinIndex) {
    const [, , label, description, translation] = book.anatomy[mapIndex].pins[pinIndex];
    $("anat-info").innerHTML = `<h3>${escape(label)}</h3><p class="muted">${escape(description)}${tamil(translation)}</p>`;
    for (const id of ["anat-photo", "anat-legend"]) markPressed($(id), "[data-pin]", pinIndex, "pin");
  }

  function setMap(index) {
    mapIndex = index;
    const map = book.anatomy[index];
    const view = views.get(map.slot);
    $("anat-photo").innerHTML = imageMarkup(view) + map.pins.map(([x, y, label], i) =>
      `<button class="pin" type="button" data-pin="${i}" style="left:${x}%;top:${y}%" aria-label="${escape(label)}">${i + 1}</button>`
    ).join("");
    $("anat-legend").innerHTML = map.pins.map(([, , label], i) =>
      `<button class="btn" type="button" data-pin="${i}">${i + 1} · ${escape(label)}</button>`
    ).join("");
    markPressed($("anat-choices"), "[data-map]", index, "map");
    setPin(0);
  }

  $("anat-choices").addEventListener("click", event => {
    const button = event.target.closest("[data-map]");
    if (button) setMap(Number(button.dataset.map));
  });
  for (const id of ["anat-photo", "anat-legend"]) {
    $(id).addEventListener("click", event => {
      const button = event.target.closest("[data-pin]");
      if (button) setPin(Number(button.dataset.pin));
    });
  }
  setMap(0);

  const inputs = [
    ["soffit", "Rail datum to lowest soffit or trim", "ரெயிலிலிருந்து மிகத் தாழ்ந்த சாஃபிட் அல்லது விளிம்பு வரை", "in", 96],
    ["coping", "Rail datum to level coping", "ரெயிலிலிருந்து சம கோப்பிங் வரை", "in", 72],
    ["gate", "Gate leaf height", "கேட் உயரம்", "in", 84],
    ["opening", "Clear opening C2–R", "C2–R திறப்பு அகலம்", "ft", 15],
    ["pocket", "Inside run-back length", "உள் கேட் பாக்கெட் நீளம்", "ft", 16.5],
    ["rise", "Net road-to-landing rise", "ரோட்டிலிருந்து லேண்டிங் உயர்வு", "ft", 2.15],
    ["run", "Horizontal ramp run, excluding landing", "லேண்டிங் தவிர சரிவின் கிடை நீளம்", "ft", 10.5],
    ["plaque", "NB2 rods and plaque drop", "NB2 பலகை மற்றும் கம்பி இறக்கம்", "in", 10]
  ];

  let readings = readSetting("tape", {});
  function renderInputs() {
    $("calc-in").innerHTML = inputs.map(([id, label, translation, unit, estimate]) =>
      `<div class="calc-field"><label for="measure-${id}">${escape(label)}${tamil(translation)}</label>
       <input type="number" min="0" step="any" inputmode="decimal" id="measure-${id}" data-measure="${id}" placeholder="${estimate}" value="${escape(readings[id] ?? "")}">
       <span class="small muted">${unit} · est. ${estimate}</span></div>`
    ).join("");
  }

  function renderResults() {
    const values = Object.fromEntries(inputs.map(([id, , , , estimate]) => [id, readings[id] ?? estimate]));
    const { soffit, coping, gate, opening, pocket, rise, run, plaque } = values;
    const reveal = gate - coping;
    const clearance = soffit - gate;
    const overlap = pocket - opening;
    const grade = run > 0 ? 100 * rise / run : NaN;
    const hanger = soffit - plaque;
    const rows = [
      ["Gate proud of coping", reveal, "in", reveal >= 10 && reveal <= 14 ? "Within the 10–14 in target." : "Check the 10–14 in target against the measured section."],
      ["Clearance below soffit", clearance, "in", clearance >= 9 ? "Meets the 9 in target at this reading. Recheck along the full stroke." : "Below the 9 in minimum. Recheck before fabrication."],
      ["Pocket minus clear opening", overlap, "ft", "Confirm actual overlap, stops and leaf length on the shop drawing."],
      ["Average ramp grade", grade, "%", "Rise ÷ run. Test the toe and crest with a loaded vehicle before pouring PCC."],
      ["NB2 clearance below plaque", hanger, "in", hanger >= 84 ? "Meets the 84 in planning check. Confirm the actual installation geometry." : "Below the 84 in planning check. Rework the mount before release."]
    ];
    $("calc-out").innerHTML = rows.map(([title, value, unit, note]) => `<div class="calc-result">
      <h4>${title}</h4><div class="value">${Number.isFinite(value) ? Math.round(value * 100) / 100 + (unit === "%" ? unit : " " + unit) : "Enter a positive run"}</div>
      <p class="small muted">${note}</p></div>`).join("") + `<p class="note">${Object.keys(readings).length} of ${inputs.length} readings entered. ${escape(book.estimate)}</p>`;
  }

  $("calc-in").addEventListener("input", event => {
    const input = event.target;
    if (!input.dataset.measure) return;
    if (input.value && input.validity.valid) readings[input.dataset.measure] = input.valueAsNumber;
    else delete readings[input.dataset.measure];
    saveSetting("tape", readings);
    renderResults();
  });
  $("calc-reset").addEventListener("click", () => {
    readings = {};
    saveSetting("tape", readings);
    renderInputs();
    renderResults();
  });
  renderInputs();
  renderResults();

  const tradeSets = [...book.trade, {
    id: "signoff", title: "Owner sign-off", ta: "உரிமையாளர் ஒப்புதல்",
    steps: [
      ["Select and sample the concept", "Record the concept and tape readings. Sign the physical paint sample, wash-pad station and paving dry lay before releasing quantities.", "வடிவம், தள அளவுகள், பூச்சு மாதிரி, கழுவும் தளம், கல் உலர்பதிப்பை உறுதி செய்யவும்."],
      ["Witness the final checks", "Walk the route in wet and dry conditions. Check the flush landing, drains and drains’ outfalls, work the wicket, and test the full gate stroke, lighting and controls.", "ஈரத்திலும் உலர்ந்த நிலையிலும் நடைபாதை, லேண்டிங், வடிகால், விக்கெட், முழு கேட் நகர்வு மற்றும் விளக்குகளைச் சோதிக்கவும்."]
    ]
  }];
  $("trade-controls").innerHTML = tradeSets.map(trade => `<button type="button" class="btn" data-trade="${trade.id}">${escape(trade.title)}</button>`).join("");
  $("trade-sheets").innerHTML = tradeSets.map(trade => `<article class="trade-sheet" id="trade-${trade.id}" hidden>
    <h3>${escape(trade.title)}${tamil(trade.ta)}</h3><ol>${trade.steps.map(([title, text, translation]) =>
      `<li><h4>${escape(title)}</h4><p>${escape(text)}${tamil(translation)}</p></li>`).join("")}</ol></article>`).join("");
  function setTrade(id) {
    markPressed($("trade-controls"), "[data-trade]", id, "trade");
    tradeSets.forEach(trade => {
      const sheet = $("trade-" + trade.id);
      sheet.hidden = trade.id !== id;
      sheet.classList.toggle("print-active", trade.id === id);
    });
  }
  $("trade-controls").addEventListener("click", event => {
    const button = event.target.closest("[data-trade]");
    if (button) setTrade(button.dataset.trade);
  });
  setTrade(tradeSets[0].id);

  let restorePrint = null;
  window.addEventListener("beforeprint", () => {
    if (document.body.dataset.print === "trade" || restorePrint) return;
    const closedDetails = [...document.querySelectorAll("main details:not([open])")];
    const hiddenSheets = [...document.querySelectorAll(".trade-sheet[hidden]")];
    closedDetails.forEach(detail => { detail.open = true; });
    hiddenSheets.forEach(sheet => { sheet.hidden = false; });
    restorePrint = () => {
      closedDetails.forEach(detail => { detail.open = false; });
      hiddenSheets.forEach(sheet => { sheet.hidden = true; });
    };
  });
  window.addEventListener("afterprint", () => {
    if (restorePrint) restorePrint();
    restorePrint = null;
    delete document.body.dataset.print;
  });
  $("print-trade").addEventListener("click", () => {
    document.body.dataset.print = "trade";
    window.print();
  });
  $("print-book").addEventListener("click", async () => {
    const images = [...document.querySelectorAll("main img[loading=lazy]")];
    images.forEach(image => { image.loading = "eager"; });
    await Promise.allSettled(images.map(image => image.decode()));
    window.print();
  });

  $("estimate-print").textContent = book.estimate;
  $("footer").textContent = book.estimate;
})();
