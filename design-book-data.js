/*
 * Thiruttani Residence — Entrance Design Book · content data
 * Loaded after gallery-data.js. Render images are referenced by their
 * approved ID (resolved through window.V9_DATA so every score shown is the
 * exact published Opus 5.5 / Gemini 4 Neon / LOWER value). Site photos,
 * bases and SVG sheets are plain relative paths from V7_MASTER/V9_REAL_MODERN/.
 * ALL dimensions, heights, grades and waste % are ESTIMATES — verify on site
 * with tape & water-tube level before ordering stone or fabricating.
 */
window.DESIGN_BOOK = {
  meta: {
    title: "Entrance design book",
    house: "Thiruttani Residence",
    estimate: "ESTIMATE — verify on site with tape & water-tube level before ordering stone or cutting / fabricating.",
    paintNote: "Match against your built house Veranda paint scheme on physical dealer shade cards in daylight before bulk purchase.",
    renderNote: "Renders are design-communication pictures, not measured drawings. Where a render and the written spec disagree, build to the written spec."
  },

  /* ---------- Section 2: originals ---------- */
  originals: [
    {
      id: "front",
      label: "Front Elevation",
      stages: [
        { label: "Original site photo", src: "img/inputs/01_original_front_base.jpg", note: "The plain built structure as photographed: 4 RCC pillars L / C1 / C2 / R, canopy slab, bare block walls and threshold." },
        { label: "Clean base · untrimmed", src: "img/refs/bases/CLEAN_V8_FRONT_UNTRIMMED.jpg", note: "Rubble cleared and walls cleaned up at their present height, before any civil trim." },
        { label: "Clean base · trimmed", src: "img/refs/bases/CLEAN_V8_FRONT.jpg", note: "1 top block course (~8 in) removed so coping lands on one level plane (~6.0 ft target), and 1 bottom gate-threshold row cut. This is the base every front render was drawn on." }
      ],
      prep: [
        "Remove 1 top block course (~8 in) on the two front bays and the permanent right stub — allow for the 2–3 in weathered coping build-up so all coping ends on ONE level plane (~6.0 ft above the gate-rail datum).",
        "Cut 1 bottom threshold row (~8–9 in) across C2–R only after a trial pit / scan confirms unreinforced block or fill. Any plinth beam or footing conflict goes to the site engineer.",
        "Clear loose rubble and spoil from the forecourt so the slope and landing can be surveyed."
      ]
    },
    {
      id: "approach",
      label: "Road-Left Approach",
      stages: [
        { label: "Original site photo", src: "img/inputs/05_original_angle_from_left_road.jpg", note: "Approach from the road, left side — shows the slope rising to the gate line." },
        { label: "Clean base", src: "img/refs/bases/CLEAN_V8_APPROACH.jpg", note: "Same camera, cleaned and height-corrected. Base for every V5 approach render and the outside paving studies." }
      ],
      prep: [
        "Survey road crown, both wheel lines, the walking path and the drain outfall invert before any PCC.",
        "Keep a ≥4 ft dead-level landing at the gate line; the slope (~2.0–2.3 ft rise, estimate) starts only after it.",
        "Physically test a loaded sedan's toe and crest clearance on the formed slope before pouring."
      ]
    },
    {
      id: "inside-wide",
      label: "Inside Wide Courtyard",
      stages: [
        { label: "Original site photo", src: "img/refs/site_new/NEW_05_inside_wide_clear.jpg", note: "Inside courtyard looking back at the gate wall — the gate pocket side." },
        { label: "Clean base", src: "img/refs/bases/CLEAN_V8_INSIDE_WIDE.jpg", note: "Cleaned inside base used for V_IN courtyard renders and inside paving studies." }
      ],
      prep: [
        "Clear the inside run-back strip (~2.0–2.5 ft wide) behind L–C1 and C1–C2 — the gate slides here, so it must stay completely empty.",
        "Trial-pit the run-back strip before cutting; unreinforced block / fill only.",
        "Mark the two existing side-wall grooves on the inside faces by water-tube before plastering."
      ]
    },
    {
      id: "inside-bays",
      label: "Inside Bays · Person Scale",
      stages: [
        { label: "Original site photo", src: "img/refs/site_new/NEW_08_inside_bays_person_scale.jpg", note: "Inside bays with a person standing — the true human-scale reference for wall and gate heights." },
        { label: "Clean base", src: "img/refs/bases/CLEAN_V8_INSIDE_BAYS.jpg", note: "Cleaned inside-bays base used for the Z6 inside-corridor close-ups." }
      ],
      prep: [
        "Use the person in the photo only as a sanity check — set real heights by tape from the gate-rail datum.",
        "Snap the V-track chalk line ≥4–5 in clear of the inside faces of C2, C1 and L before cutting floor granite.",
        "Nothing is fixed to the inside faces of L, C1, L–C1 or C1–C2 — no sconce, tap, motor, plaque, pipe or hose reel."
      ]
    }
  ],

  refPhotos: [
    { src: "img/refs/site_new/NEW_01_drone_overhead.jpg", title: "Drone overhead", governs: "Proves the L–C2 wall length can take the ~15 ft single-leaf sliding gate pocket, and that the forecourt is deep (>10 ft) enough for a level landing plus slope." },
    { src: "img/inputs/04_style_house_elevation_built.jpg", title: "Built main house elevation", governs: "Source of the warm ivory, matte charcoal and oiled-teak palette. Every entrance colour is matched back to this house." },
    { src: "img/inputs/05_original_close_wall_scale.jpg", title: "Close wall & pillar scale", governs: "Block course size and pillar proportion — used to judge the one-course trim and groove spacing." },
    { src: "img/inputs/05_original_evening_wide_right_wall.jpg", title: "Evening wide, right wall", governs: "The angled temporary right wall and neighbour warehouse boundary — kept plain, with one sconce." },
    { src: "img/refs/site_new/NEW_03_inside_stub_height_person.jpg", title: "Inside right stub with person", governs: "Human-scale height of the right stub from inside — checks tap, plaque and sconce stacking heights." },
    { src: "img/refs/marked_height_2grooves_inside.jpg", title: "Marked 2 grooves on side wall", governs: "The master height-transfer datum. These two existing grooves are copied by water-tube level onto the inside L–C1 and C1–C2 faces." },
    { src: "img/refs/marked_temp_right_wall.jpg", title: "Marked temporary right wall", governs: "Plain economical warm-ivory paint, charcoal base, 1 sconce, square vent left untouched. No plumbing or motor loads on it." },
    { src: "img/refs/parking_6_patterns_owner.jpg", title: "Owner's 6 paving patterns", governs: "The six 2×3 ft black-bordered granite layouts (P01–P06) studied in the paving guide and D1 sheet." },
    { src: "img/refs/exact_2x3_granite_wide.jpg", title: "Owner's 2×3 ft granite", governs: "The target stone: fine salt-and-pepper speckled light grey granite with matte black borders. Ignore any swirl texture in renders." },
    { src: "img/inputs/04_style_neighbour_fascia_pillars.jpg", title: "Neighbour canopy & pillars", governs: "Proportion reference for the canopy fascia depth and pillar width." }
  ],

  /* ---------- Section 3: heights & rules ---------- */
  rules: [
    { t: "One datum for everything", d: "Every height is measured from ONE line: the finished, dead-level gate rail / landing at the gate line. Transfer the existing side-wall coping and its two grooves across L, C1, C2 and R with a water-tube level and pencil it on every pillar before any trimming. Never eyeball a height from a render." },
    { t: "Trial pit before the threshold cut", d: "The ~8–9 in floor cut across C2–R and the ~2.0–2.5 ft inside run-back strip are for unreinforced block / fill only. Dig a trial pit or scan first. If you hit a plinth beam, tie beam, footing or pipe — stop and call the site engineer." },
    { t: "V-track ≥4–5 in clear of ALL 3 inside pillars", d: "Snap a dead-straight chalk line so the flush SS 304 floor V-track sits at least 4–5 in clear in front of the finished inside faces of C2, C1 and L (count plaster, skirting and the gate handle). Do this BEFORE cutting or bedding courtyard granite. (Reviewer redline on R03_Z6.)" },
    { t: "The gate pocket stays 100% empty", d: "Zero inside sconces, taps, motors, plaques, pipes or hose reels on the inside faces of L, C1, L–C1 and C1–C2. The motor sits at the inside C2 jamb; the 7 canopy downlights (1-3-1-2) light the inside threshold." },
    { t: "Grooves are formed, never cut", d: "Every groove is formed in the fresh cement-plaster skim with a PVC / aluminium bead and straightedge. Never saw-cut into RCC or blocks. One groove / relief move per front bay. No LED strips in any groove, no backlit panels." },
    { t: "One flush wash pad on the level landing", d: "The tap sits over ONE flush 2×3 ft dark flamed granite pad that replaces exactly one paving module, aligned to the joint lines, no lip. Fall 1:50 to a flush 450–600 mm SS 304 slot drain. The pad sits fully on the level landing — never on the slope or across the crest drain." },
    { t: "Temporary right wall stays plain", d: "Warm-ivory economical paint, matching charcoal painted base, one matte-black up/down sconce, square vent untouched. No grooves, no stone, no plumbing or motor loads on a wall that will come down." }
  ],

  /* ---------- Section 4: palette ---------- */
  palette: [
    { name: "Warm Ivory body", hexes: ["#E6D9C3"], where: "All plaster walls, pillars, right stub, fascia bands. Coping a touch lighter (cream #F1E8D6).", check: "Hold the dealer card against the built house's ivory wall at mid-morning." },
    { name: "Warm Greige-Taupe", hexes: ["#B8A792"], where: "Recessed / framed bay fields (R04 C1–C2, R02 C1–C2) and the taupe-charcoal fascia option.", check: "Check beside the ivory — it should read as a calm step darker, never pink or grey." },
    { name: "Matte Architectural Charcoal", hexes: ["#2B2A28"], where: "Series A splash dado, pillar boots, fascia groove centre, temp-wall base. Flat-charcoal soffit option targets #2E3033.", check: "Matte only. Compare to the house's charcoal bands; reject anything with sheen." },
    { name: "Warm Oiled Teak / Walnut", hexes: ["#7C4B27", "#463122"], where: "Teak: gate planks, G-D crown, bench cap. Walnut: the default rolled-paint soffit.", check: "Match wood-coated aluminium samples to the house's teak doors, outdoors, not under shop light." },
    { name: "Flamed granite + Brushed SS 304", hexes: ["#9A9894", "#1E1D1C", "#B9BCBF"], where: "Salt-and-pepper light grey flamed paving, black flamed borders / skirting / wash pad, brushed SS 304 gate frame, drains, track.", check: "Get real yard samples of the grey and black stone; wet-test both for slip before ordering." }
  ],

  /* ---------- Section 1 + 5: concepts ---------- */
  concepts: [
    {
      id: "R04", num: 1, title: "Ashlar Rhythm", badge: "Top Dual-Gold Pick",
      hook: "Flush ashlar grooves, a greige framed bay and a teak-crowned gate.",
      lede: "Large flush single-tone ashlar V-grooves on L–C1, a calm greige-taupe field inside a thin ivory border on C1–C2, triple collar grooves on the pillars, and a charcoal-slat gate whose proud top is warm teak.",
      thumb: "R04_V6",
      heroViews: [
        { label: "Day (V6)", id: "R04_V6" },
        { label: "Dusk (V6)", id: "R04_DUSK_V6" },
        { label: "Dusk + Bench", id: "R04_V2" },
        { label: "Ashlar Detail", id: "R04_Z2" },
        { label: "Canopy Dusk", id: "R04_DUSK_Z7" },
        { label: "Inside", id: "R04_Z6" }
      ],
      moreViews: [
        { label: "Ashlar Dusk", id: "R04_DUSK_Z2" },
        { label: "Canopy Day", id: "R04_Z7" },
        { label: "Inside Dusk", id: "R04_DUSK_Z6" }
      ],
      series: "B",
      zones: [
        { from: 84, to: 96, plus: true, c: "#463122", label: "Clear headroom ≥9 in to the plain walnut-painted soffit. Above: 3-zone fascia — ivory bands, grooved charcoal centre, underside drip." },
        { from: 72, to: 84, c: "#7C4B27", label: "Gate only: G-D proud crown in warm oiled teak, 10–14 in above the coping." },
        { from: 69, to: 72, c: "#F1E8D6", label: "Cream weathered coping, top fall + underside drip, one level plane (~6.0 ft)." },
        { from: 15, to: 69, c: "#E6D9C3", c2: "#B8A792", label: "L–C1: flush ivory ashlar V-grooves (~900×300 mm). C1–C2: smooth greige field inside a 65 mm ivory border." },
        { from: 0, to: 15, c: "#1E1D1C", label: "Series B: 15 in flush dark flamed granite skirting on walls, pillars and right stub." }
      ],
      sizes: [
        "<b>L–C1 ashlar:</b> W-V V-grooves 10–12 mm wide × 8–10 mm deep, ~900 × 300 mm staggered half-bond, one tone only — no tinting of single blocks.",
        "<b>C1–C2 field:</b> smooth greige-taupe (#B8A792 target) inside a 65 mm flat ivory border, ≤15 mm proud, chamfered top drip.",
        "<b>Pillars:</b> smooth ivory with triple horizontal collar grooves near the top (W-V profile).",
        "<b>Base:</b> Series B 15 in flush dark flamed granite on both bays, all pillars and the right stub. Temp right wall stays charcoal paint.",
        "<b>Bench (optional):</b> granite plinth + teak deck, ~75–80% of L–C1, 17–18 in seat, 16–18 in deep. Seatless (V6) also approved."
      ],
      spec: [
        "<b>Gate G-D:</b> brushed SS 304 frame, ~180–200 mm matte charcoal horizontal slats on the lower zone, warm oiled-teak band filling ONLY the 10–14 in proud top. Nested ~3 ft wicket at the right end.",
        "<b>Canopy:</b> 3-zone grooved fascia with drip; plain plastered soffit in flat walnut rolled paint (ivory and charcoal also Dual-Gold — see the canopy guide).",
        "<b>Lighting:</b> fixed cast-in 2-1-3-1 outside / 1-3-1-2 inside, 3000K; 6 matte-black outside sconces; no LEDs in grooves.",
        "<b>Tap:</b> right stub, spout ~22–26 in over one flush 2×3 ft dark pad + SS slot drain.",
        "<b>Name board:</b> NB5 low pier ~2.5–3.0 ft, granite-capped to match the garden kerb — RATNAKALA NILAYAM.",
        "<b>Paving:</b> P01 Classic Brick outside."
      ],
      build: {
        grooves: "Fix PVC/Al V-beads for the ashlar on a snapped string grid: horizontal courses first (300 mm), then staggered verticals (900 mm, half-bond). On C1–C2 fix the 65 mm border battens, then trowel the field smooth. Pillar collars: three horizontal beads near the top, levelled from the datum.",
        base: "Fix 15 in dark flamed granite skirting flush after plaster cures, mechanically fixed + adhesive, top edge sealed. Paint the temporary right wall's base charcoal instead.",
        gate: "G-D: confirm the teak crown fills exactly the measured proud reveal (10–14 in). Wicket top rail must not cut below the teak — reviewers flagged a low wicket head under a continuous crown; keep ≥ door headroom through the wicket."
      },
      redlines: [
        "R04_V2 bench runs ~100% of L–C1 in the render — build it at ~75–80% with clear ends.",
        "R04_V6 wash pad reads as a small mat — build a true flush 2×3 ft dark flamed pad on the paving module with a visible SS slot drain.",
        "R04_Z2 / Z7: render omits the SS bottom rail and the sliding overlap at C2 — the real leaf has a full SS bottom rail, an end stile and overlaps the C2 jamb.",
        "R04_Z6: track hugs the C2 boot in the render — set it ≥4–5 in clear."
      ]
    },
    {
      id: "R01", num: 2, title: "Calm Frame & Flutes", badge: "Timeless All-Rounder",
      hook: "One raised ivory frame, straight vertical flutes, SS + teak gate.",
      lede: "The quietest family: a flat raised ivory border frame on L–C1, straight vertical plaster flutes on C1–C2, plain pillars on a charcoal boot, and a brushed-SS gate with horizontal teak planks.",
      thumb: "R01_V5",
      heroViews: [
        { label: "Approach + Bench", id: "R01_V5" },
        { label: "Dusk 3000K", id: "R01_DUSK_V5" },
        { label: "Seatless", id: "R01_V6" },
        { label: "Wall Detail", id: "R01_DUSK_Z1" },
        { label: "Inside Corridor", id: "R01_Z6" }
      ],
      moreViews: [
        { label: "Wall Detail Day", id: "R01_Z1" },
        { label: "Bench & Garden", id: "R01_Z3" },
        { label: "Bench Dusk", id: "R01_DUSK_Z3" },
        { label: "Seatless Dusk", id: "R01_DUSK_V6" },
        { label: "Inside Dusk", id: "R01_DUSK_Z6" }
      ],
      series: "A",
      zones: [
        { from: 84, to: 96, plus: true, c: "#463122", label: "Clear headroom ≥9 in to a flat walnut-painted soffit. Above: 3-zone fascia, black grooved centre." },
        { from: 72, to: 84, c: "#7C4B27", c2: "#B9BCBF", label: "Gate only: G-A teak planks continuing through the proud top, inside a brushed SS frame." },
        { from: 69, to: 72, c: "#F1E8D6", label: "Cream weathered coping with drip, one level plane (~6.0 ft)." },
        { from: 16, to: 69, c: "#E6D9C3", label: "L–C1: one flat raised ivory border frame (≤15 mm proud). C1–C2: straight vertical flutes at 100–150 mm pitch." },
        { from: 0, to: 16, c: "#2B2A28", label: "Series A: smooth matte-charcoal elastomeric painted dado (15–18 in band; 16 in shown)." }
      ],
      sizes: [
        "<b>L–C1 frame:</b> W-R flat band 50–65 mm wide, ≤15 mm proud, chamfered top drip, ivory on ivory. One frame per bay.",
        "<b>C1–C2 flutes:</b> W-F straight vertical U-grooves at 100–150 mm pitch (never tighter than 100 mm), 10–12 mm wide × 8–10 mm deep, stopping cleanly at dado and coping lines.",
        "<b>Pillars:</b> plain smooth ivory on a charcoal boot.",
        "<b>Base:</b> Series A charcoal dado. Series B granite also approved (R01_CMP_EXT_V6, Dual-Gold).",
        "<b>Bench:</b> floating 30 mm dark flamed granite slab with 60 mm front edge on a 100–150 mm recessed dark plinth, ~75–80% of L–C1, 17–18 in seat, 16–18 in deep. Seatless (V6) also approved."
      ],
      spec: [
        "<b>Gate G-A:</b> brushed SS 304 frame, ~150 mm horizontal teak-tone wood-coated aluminium planks + 2 slim SS bars at 1/3 and 2/3 height; planks run through the proud top.",
        "<b>Canopy:</b> black grooved fascia centre; flat walnut rolled-paint soffit (charcoal Dual-Gold on Z6).",
        "<b>Lighting:</b> 2-1-3-1 / 1-3-1-2 fixed downlights, 3000K; 6 outside sconces; 1 serviceable under-bench strip; 1 frangipani uplight.",
        "<b>Tap:</b> right stub, ~22–26 in spout over a flush 2×3 ft dark pad + SS slot drain.",
        "<b>Name board:</b> right-stub flush brushed-SS plaque at ~5 ft — MUNIRATHINAM & / KALAVATI NILAYA.",
        "<b>Paving:</b> P01 Classic Brick outside."
      ],
      build: {
        grooves: "Fix the 50–65 mm raised frame battens on L–C1 from the datum (equal margins to pillars, dado and coping). On C1–C2 set out flute centres with a tape from the bay centre so end flutes are equal, then fix vertical U-beads plumb at 100–150 mm pitch.",
        base: "Series A: two coats matte-charcoal elastomeric to a level line 15–18 in from the landing (16 in default). Wrap the pillar boots at the same line.",
        gate: "G-A: the two SS accent bars sit at 1/3 and 2/3 of the leaf height and carry straight through the wicket seam."
      },
      redlines: [
        "R01_V5 / Z3: the render bench runs ~93–95% of L–C1 and reads as a solid box — build ~75–80% length with a visible recessed plinth.",
        "R01_V6: render flutes look ~75–85 mm apart — build at 100–150 mm pitch.",
        "R01_V6: crest slot drain cuts slabs mid-course — give it straight black closure strips on both sides.",
        "R01_Z6: gate proud reads ~15 in and the track sits tight to C2 — hold the 10–14 in reveal and ≥4–5 in track clearance."
      ]
    },
    {
      id: "R03", num: 3, title: "G1 Black & Teak", badge: "Bold Black & Teak",
      hook: "Matte-black frame, rich teak planks, charcoal pillar reveals.",
      lede: "The boldest contrast: spaced vertical U-grooves on L–C1, up to three broad offset V-grooved fields on C1–C2, a 45 mm charcoal reveal on each pillar, and a matte-black gate with rich teak planks.",
      thumb: "R03_V_NB5",
      heroViews: [
        { label: "Day Front", id: "R03_V_NB5" },
        { label: "Dusk 3000K", id: "R03_DUSK_NB5" },
        { label: "Bench Detail", id: "R03_Z3" },
        { label: "Inside Corridor", id: "R03_Z6" }
      ],
      moreViews: [
        { label: "Bench Dusk", id: "R03_DUSK_Z3" },
        { label: "NB4 Pillar Tablet", id: "NB_R03_PILLAR" },
        { label: "NB4 Dusk", id: "NB_R03_DUSK" }
      ],
      series: "A",
      zones: [
        { from: 84, to: 96, plus: true, c: "#2E3033", label: "Clear headroom ≥9 in to a flat matte-charcoal painted soffit. Above: black grooved fascia." },
        { from: 72, to: 84, c: "#7C4B27", c2: "#151515", label: "Gate only: G-B rich teak planks in a matte-black frame, proud 10–14 in." },
        { from: 69, to: 72, c: "#F1E8D6", label: "Cream weathered coping with drip, one level plane (~6.0 ft)." },
        { from: 16, to: 69, c: "#E6D9C3", c2: "#D9CDB8", label: "L–C1: spaced vertical U-grooves (~150 mm rhythm). C1–C2: max 3 broad offset fields scored with 10 mm V-grooves." },
        { from: 0, to: 16, c: "#2B2A28", label: "Series A: matte-charcoal painted dado — one level line on every wall and pillar." }
      ],
      sizes: [
        "<b>L–C1:</b> W-F spaced straight vertical U-grooves at ~150 mm rhythm, 10–12 mm × 8–10 mm.",
        "<b>C1–C2:</b> at most 3 broad calm offset rectangles scored with 10 mm W-V V-grooves, ending cleanly at the coping and dado lines.",
        "<b>Pillars:</b> smooth ivory with a 45 mm recessed charcoal reveal on the lower two-thirds.",
        "<b>Base:</b> Series A charcoal dado at one level line.",
        "<b>Bench:</b> slim floating dark granite slab (~75–80%) beside an ivory-plastered garden kerb with one frangipani."
      ],
      spec: [
        "<b>Gate G-B:</b> matte-black powder-coated SS 304 / GI frame with SS hardware, crisp horizontal rich oiled-teak wood-coated aluminium planks (~150 mm, ~8 mm shadow joints) full height.",
        "<b>Canopy:</b> black grooved fascia centre; flat charcoal rolled-paint soffit.",
        "<b>Lighting:</b> 2-1-3-1 / 1-3-1-2 fixed downlights, 3000K; 6 outside sconces; under-bench strip; frangipani uplight.",
        "<b>Tap:</b> right stub, ~22–26 in spout over a flush 2×3 ft dark pad.",
        "<b>Name board:</b> NB4 vertical tablet on narrow Pillar R — GOVINDAM only. NB5 low-pier alternative shown in the hero.",
        "<b>Paving:</b> P01 Classic Brick outside."
      ],
      build: {
        grooves: "Set vertical U-beads on L–C1 at ~150 mm from the bay centre outward. On C1–C2 lay out the (max 3) rectangles full size in chalk first and get owner OK before fixing V-beads. Form the 45 mm pillar reveals with a recessed bead to two-thirds height.",
        base: "One continuous dado line on every face — reviewers flagged a stepped-up dado behind the bench (R03_Z3). Snap one level line and keep it.",
        gate: "G-B: the proud top must be 10–14 in; the render shows only ~9 in with a solid black head rail. Let the teak planks continue into the proud zone."
      },
      redlines: [
        "R03_Z6 REDLINE: set the flush SS 304 V-track ≥4–5 in clear of the inside faces of C2, C1 and L by chalk line before cutting floor granite; copy both inside grooves from the built wall by water-tube.",
        "R03_V_NB5: landing reads only ~2 ft deep — build the ≥4 ft level landing.",
        "R03_Z3: three different dado heights in one frame — build one level dado line."
      ]
    },
    {
      id: "R02", num: 4, title: "Courtyard Datum", badge: "Left-Tap & Datum",
      hook: "The house's two grooves carried round; tap at the C1 end.",
      lede: "Ties the entrance to the built side wall: the two existing horizontal grooves continue across L–C1, a recessed greige panel sits in C1–C2, and the gate's SS mid-rail lines up with the coping. Tap moves to the C1 end of the bench.",
      thumb: "R02_Z2",
      heroViews: [
        { label: "Bay & Tap Detail", id: "R02_Z2" },
        { label: "Inside Corridor", id: "R02_Z6" },
        { label: "Inside Dusk", id: "R02_DUSK_Z6" }
      ],
      moreViews: [
        { label: "5 in Skirting A/B", id: "R02_CMP_IN_BASE_ALT" },
        { label: "Walnut Soffit A/B", id: "R02_CMP_SOFFIT_WALNUT_Z6" },
        { label: "Charcoal Soffit A/B", id: "R02_CMP_SOFFIT_CHARCOAL_Z6" }
      ],
      series: "B",
      zones: [
        { from: 84, to: 96, plus: true, c: "#E6D9C3", label: "Clear headroom ≥9 in to a flat matte-ivory painted soffit. Above: taupe-charcoal grooved fascia." },
        { from: 72, to: 84, c: "#7C4B27", label: "Gate only: G-F teak planks, proud 10–14 in above coping." },
        { from: 69, to: 72, c: "#F1E8D6", label: "Cream coping with drip. The gate's SS mid-rail lines up with this level." },
        { from: 15, to: 69, c: "#E6D9C3", c2: "#B8A792", label: "L–C1: 2 horizontal U-grooves copied from the built side wall. C1–C2: 12–15 mm recessed greige panel with 6 in ivory margin." },
        { from: 0, to: 15, c: "#1E1D1C", label: "Series B: 15 in flush dark flamed granite skirting incl. right stub." }
      ],
      sizes: [
        "<b>L–C1:</b> W-U 2 horizontal U-grooves (15–20 mm × 10–12 mm) at exactly the levels of the built side wall's grooves — water-tube transfer.",
        "<b>C1–C2:</b> W-P 12–15 mm recessed flat panel in greige-taupe with a 6 in ivory margin.",
        "<b>Pillars:</b> smooth ivory + 1 thin 20 mm central vertical charcoal reveal.",
        "<b>Base:</b> Series B 15 in dark flamed granite skirting.",
        "<b>Bench:</b> granite plinth + teak cap, shortened to ~60–65% of L–C1 so garden | bench | tap fit in order from L."
      ],
      spec: [
        "<b>Gate G-F:</b> brushed SS 304 frame, horizontal teak planks + brushed SS mid-rail at the coping datum, made as aligned separate segments on leaf and wicket.",
        "<b>Canopy:</b> taupe-charcoal grooved fascia; flat ivory soffit (walnut / charcoal A/B shown).",
        "<b>Lighting:</b> 2-1-3-1 / 1-3-1-2 fixed downlights, 3000K; 6 outside sconces.",
        "<b>Tap:</b> LEFT, at the C1 end of L–C1, spout ~18–22 in over a flush 2×3 ft dark pad on the level landing — seated foot-wash from the bench end.",
        "<b>Name board:</b> NB2 twin-rod soffit hanger in front of R / stub, ≥7 ft clear — KANTAM NILAYAM.",
        "<b>Paving:</b> P04 Grid."
      ],
      build: {
        grooves: "Water-tube the two existing side-wall groove levels onto L, C1 and both bays; fix horizontal U-beads exactly on those marks so the grooves read as one continuous line round the corner. C1–C2: batten the 6 in margin and form the 12–15 mm recess.",
        base: "15 in dark flamed granite skirting flush, sealed top joint. Keep the speckle fine — reviewers flagged a swirly 'foil' look in the render.",
        gate: "G-F: the leaf needs a real SS end stile and must overlap behind C2 — the render shows planks butting into C2. Align the mid-rail to the measured coping height on both leaf and wicket."
      },
      redlines: [
        "R02_Z6: render dado looks ~21–22 in — build 15–18 in (16 in default).",
        "R02_Z2 / Z6: upper guide roller at the inside C2 jamb and travel end-stop at L are not drawn — they are required.",
        "NB2 hanger: tape the soffit underside first; the band between ≥7 ft clear and the soffit is tight."
      ]
    },
    {
      id: "R05", num: 5, title: "Linear Band & Verticals", badge: "Vertical Teak Courtyard",
      hook: "Horizontal V-band outside, vertical teak slats inside.",
      lede: "Horizontal V-grooves across the upper L–C1, one recessed charcoal strip beside C2, and a brushed-SS gate with straight vertical teak slats. Shown here mainly from the inside courtyard.",
      thumb: "R05_V_IN",
      heroViews: [
        { label: "Inside Wide", id: "R05_V_IN" },
        { label: "Inside Dusk", id: "R05_DUSK_V_IN" },
        { label: "Walnut Soffit", id: "R05_CMP_SOFFIT_WALNUT_IN" }
      ],
      moreViews: [
        { label: "Charcoal Soffit A/B", id: "R05_CMP_SOFFIT_CHARCOAL_IN" },
        { label: "5 in Skirting A/B", id: "R05_CMP_IN_BASE_ALT" },
        { label: "5 in Skirting Dusk", id: "R05_DUSK_IN_BASE_ALT" },
        { label: "NB3 Recess", id: "NB_R05_RECESS" }
      ],
      series: "A",
      zones: [
        { from: 84, to: 96, plus: true, c: "#E6D9C3", label: "Clear headroom ≥9 in to a flat ivory painted soffit (walnut Dual-Gold A/B). Black grooved fascia above." },
        { from: 72, to: 84, c: "#7C4B27", c2: "#B9BCBF", label: "Gate only: G-C vertical teak slats in a brushed SS frame, proud 10–14 in." },
        { from: 69, to: 72, c: "#F1E8D6", label: "Cream coping with drip, one level plane." },
        { from: 16, to: 69, c: "#E6D9C3", c2: "#2B2A28", label: "L–C1: horizontal V-grooves (~100 mm pitch) over the upper ~60%. C1–C2: smooth ivory + one recessed ~300 mm charcoal strip beside C2." },
        { from: 0, to: 16, c: "#2B2A28", label: "Series A: matte-charcoal painted dado." }
      ],
      sizes: [
        "<b>L–C1:</b> W-V horizontal V-grooves at ~100 mm pitch across the upper ~60%; smooth ivory below.",
        "<b>C1–C2:</b> smooth warm ivory + one recessed ~300 mm wide matte-charcoal vertical strip beside C2 (W-P + two-tone).",
        "<b>Pillars:</b> plain smooth ivory, charcoal boot.",
        "<b>Base:</b> Series A charcoal dado; inside, 16 in dado or 5 in grey offcut skirting.",
        "<b>Bench:</b> exterior teak / WPC cap on a recessed dark granite plinth, ~75–80% of L–C1."
      ],
      spec: [
        "<b>Gate G-C:</b> brushed SS 304 frame, straight vertical teak-tone wood-coated aluminium slats ~100 mm wide, 10–12 mm shadow gap, solid dark rear backing.",
        "<b>Canopy:</b> black grooved fascia; flat ivory soffit (walnut and charcoal A/B both approved, walnut Dual-Gold).",
        "<b>Lighting:</b> inside courtyard lit only by the 1-3-1-2 downlights — zero inside wall sconces.",
        "<b>Tap:</b> right stub, ~22–26 in spout over a flush 2×3 ft dark pad.",
        "<b>Name board:</b> NB3 shallow 12–15 mm recessed charcoal plaque field on the right stub at ~5 ft — KANTAM NILAYAM.",
        "<b>Paving:</b> P04 Grid."
      ],
      build: {
        grooves: "Fix horizontal V-beads on L–C1 from the coping down at ~100 mm pitch for the upper ~60%, all levelled off the datum. Form the 300 mm charcoal strip recess beside C2 with two vertical battens.",
        base: "Series A dado outside. Inside: choose 16 in dado or 5 in floor-matched grey granite offcut skirting (decision page).",
        gate: "G-C: slats must be dead straight, constant ~100 mm width and 10–12 mm gaps — the render shows bowed slats. Insist on jig-welded framing."
      },
      redlines: [
        "R05_V_IN: render slats bow and vary — fabricator works from a measured shop drawing, not the picture.",
        "R05_V_IN: gate reads as sitting in the jamb — the real leaf overlaps behind C2 with an upper guide roller at the inside C2 jamb."
      ]
    }
  ],

  /* ---------- Section 6: trade guides ---------- */
  trades: [
    {
      id: "gate", tab: "Sliding gate & wicket", trade: "SS / steel fabricator",
      intro: "One continuous single-leaf sliding gate with a hinged wicket nested in its right end. No floor post anywhere.",
      specs: [
        "<b>Leaf:</b> ~15 ft clear opening × ~7.0–7.1 ft high above the dead-level rail datum — 10–14 in proud of the coping. Top of gate ≤ lowest soffit / light trim − 9 in over the whole stroke.",
        "<b>Wicket:</b> ~3 ft wide at the right end (right outside / left inside), same infill, slim SS stile seam. 3 heavy load-rated hinges on the moving right stile. Unbroken top and bottom rails with an eased low step-over sill. 48 in pull, mortise latch/lock, safe inside release, positive keeper holding the main leaf at R.",
        "<b>Track & guides:</b> flush SS 304 floor V-track over an engineered ground beam (~300 × 300 mm allowance), ≥4–5 in clear of the inside faces of C2, C1 and L. Upper guide rollers on verified structural support at the inside C2 jamb — never a floor post.",
        "<b>Motor:</b> inside at the C2 jamb so the rack stays engaged across the full stroke. Inside right stub R keeps the dry recessed supply / control box and fixed receiver. Bury a spare conduit R → C2 before paving.",
        "<b>Safety:</b> independent physical end stops, anti-lift / anti-derail restraint, pinch guarding, manual release, wicket-closed interlock, safety edges / photocells.",
        "<b>Finish options:</b> G-A brushed SS + teak + 2 SS bars · G-B matte-black + teak · G-C SS + vertical teak · G-D SS + charcoal slats + teak crown · G-E SS + teak + black louvre crown · G-F SS + teak + coping-datum mid-rail."
      ],
      compares: [
        { title: "Frame: G-A brushed SS vs G-B matte black", a: { label: "G-A Brushed SS", id: "R01_Z6" }, b: { label: "G-B Matte Black", id: "R01_CMP_GATE_BLACK_Z6" } },
        { title: "Infill: G-D charcoal + teak crown vs G-F all-teak + mid-rail", a: { label: "G-D Charcoal + Teak", id: "R04_Z2" }, b: { label: "G-F All-Teak", id: "R04_CMP_GATE_TEAK_Z2" } }
      ],
      extraViews: [
        { label: "G-B rear face, inside (R03)", id: "R03_Z6" },
        { label: "G-C vertical slats (R05)", id: "R05_V_IN" },
        { label: "Wicket hinges + NB4 (R03)", id: "NB_R03_PILLAR" }
      ],
      checks: [
        "Shop drawing shows full-stroke rack engagement with the motor at inside C2.",
        "Measure soffit at its lowest point and at every light trim before setting the leaf height.",
        "Trial-fit: wicket opens fully into a clear inside zone, outside the track pocket and wash/bike path."
      ]
    },
    {
      id: "paving", tab: "2×3 granite, slope & drains", trade: "Stone mason",
      intro: "2×3 ft salt-and-pepper flamed grey granite with matte-black borders. P01 Classic Brick is the #1 outside pick; P04 Grid has the lowest waste.",
      svg: "docs/svg/D1_GRANITE_6_PATTERNS_LAYOUT.svg",
      svgTitle: "D1 — all 6 owner patterns, Route 1 vs Route 2 (ESTIMATE)",
      specs: [
        "<b>Module:</b> 2×3 ft = 609.6 × 914.4 mm centre-to-centre pitch (3:2). Route 1 calibrated faces ~531.6 × 836.4 mm around 70 mm shared black strips + 2 × 4 mm joints. Cutting uncut blanks down to Route 1 loses ~20.25% before layout waste — order yard-calibrated blanks or reuse offcuts.",
        "<b>Route 2:</b> uncut 609.6 × 914.4 mm blanks with 4 mm joints in 6-slab blocks; black 75 mm borders only between blocks (~1,920 × 1,920 mm repeat).",
        "<b>Walking strip:</b> a separate ~914 mm (~3 ft) bush-hammered, transverse-grooved strip between black strips, leading straight to the wicket.",
        "<b>Stone:</b> outside 30–40 mm flamed / shot-blasted; inside 20–30 mm honed / leathered. Fine 1–3 mm salt-and-pepper speckle, no swirl, no gloss. Wet-test both grey and black samples.",
        "<b>Drains:</b> two wheel-load-rated flush SS 304 slot channels — one at the road edge (no lip), one full-width at the ramp-to-landing grade break — with silt baskets and a lawful outfall.",
        "<b>Levels:</b> ≥4 ft level landing with 1–1.5% fall to the crest drain; gate rail dead level; slope ~2.0–2.3 ft rise over ~8–11.5 ft (~17–29% mean grade, estimate). Black perimeter closure strip along every wall and pillar foot."
      ],
      compares: [
        { title: "P01 Classic Brick vs P04 Granite Grid", a: { label: "P01 Classic Brick", id: "G_P01_CLOSE" }, b: { label: "P04 Granite Grid", id: "G_P04_CLOSE" } }
      ],
      table: {
        head: ["Pattern", "Outside waste (grey / black)", "Inside waste (grey / black)", "Outside verdict", "Inside verdict"],
        rows: [
          ["P01 Classic Brick", "7% / 8%", "5% / 6%", "#1 recommended", "#3 continuity pick"],
          ["P02 Herringbone", "16% / 18%", "12% / 13%", "#3 dramatic alt, wide closure bands", "Workable inside a border"],
          ["P03 Basket Weave", "12% / 14%", "8% / 10%", "Caution", "#2 recommended"],
          ["P04 Grid", "5% / 6%", "4% / 5%", "#2 recommended, lowest waste", "#4 minimalist"],
          ["P05 Diagonal", "19% / 22%", "14% / 16%", "Not advised", "Inside-only alt"],
          ["P06 Border + Corner", "10% / 16%", "8% / 12%", "Formal alt", "#1 recommended"]
        ],
        note: "Calibrated-stock layout waste, ESTIMATE. Excludes the ~20.25% blank-trimming loss if you cut uncut blanks. Only P01 and P04 have dual-approved renders; P02, P03, P05, P06 renders are in the archive."
      },
      checks: [
        "HOLD: survey road crown, wheel lines, walking path and outfall invert.",
        "HOLD: drive a loaded sedan over the formed slope (toe + crest) before pouring PCC.",
        "String-line grid columns straight across the crest drain — joints must not jog (G_P04 redline)."
      ]
    },
    {
      id: "canopy", tab: "Canopy, soffit & 3000K light", trade: "Painter & electrician",
      intro: "Keep the canopy plain: a 3-zone grooved fascia, a flat plastered soffit in rolled paint, and the fixed cast-in downlights. No wood slats, no LED strips.",
      svg: "docs/svg/D2_MASON_GROOVE_SECTIONS.svg",
      svgTitle: "D2 — groove profiles, coping drip, wash pad, V-track, gate headroom (ESTIMATE)",
      specs: [
        "<b>Fascia:</b> 3 zones — warm ivory bands, recessed horizontally grooved matte-charcoal (or taupe-charcoal) centre, underside drip.",
        "<b>Soffit:</b> plain plastered, flat rolled paint. Pick walnut (#463122 target), warm ivory (#E6D9C3) or flat charcoal (#2E3033). Zero timber slats.",
        "<b>Downlights:</b> fixed cast-in 2-1-3-1 outside (7) and 1-3-1-2 inside (7), warm 3000K. They are the only inside lighting.",
        "<b>Sconces:</b> 6 outside only — one matte-black 2700–3000K up/down on L, C1, C2, R, the outside right stub and the temp right wall. 0 inside.",
        "<b>Extras:</b> 1 serviceable warm strip under the bench, 1 frangipani uplight, subtle flush path markers. Zero LEDs in grooves, zero backlit panels.",
        "<b>Conduit:</b> all sconce and downlight conduits in before plastering; spare conduit R → C2 for the gate."
      ],
      soffit: {
        title: "Soffit paint, 3 ways on the same view",
        hosts: [
          { label: "R04 canopy (Z7)", walnut: "R04_Z7", ivory: "R04_CMP_SOFFIT_IVORY_Z7", charcoal: "R04_CMP_SOFFIT_CHARCOAL_Z7" },
          { label: "R04 full front (V6)", walnut: "R04_V6", ivory: "R04_CMP_SOFFIT_IVORY_V6", charcoal: "R04_CMP_SOFFIT_CHARCOAL_V6" },
          { label: "R01 inside (Z6)", walnut: "R01_Z6", ivory: "R01_CMP_SOFFIT_IVORY_Z6", charcoal: "R01_CMP_SOFFIT_CHARCOAL_Z6" },
          { label: "R05 courtyard (V_IN)", walnut: "R05_CMP_SOFFIT_WALNUT_IN", ivory: "R05_V_IN", charcoal: "R05_CMP_SOFFIT_CHARCOAL_IN" },
          { label: "R04 inside (Z6)", walnut: "R04_Z6", ivory: "R04_CMP_SOFFIT_IVORY_Z6", charcoal: "R04_CMP_SOFFIT_CHARCOAL_Z6" },
          { label: "R02 inside (Z6)", walnut: "R02_CMP_SOFFIT_WALNUT_Z6", ivory: "R02_Z6", charcoal: "R02_CMP_SOFFIT_CHARCOAL_Z6" }
        ]
      },
      checks: [
        "Tape the soffit underside at its lowest point and at each light trim — the gate needs ≥9 in clear below it.",
        "Paint a 1 m² soffit sample of the chosen colour and look at it at dusk with the downlights on."
      ]
    },
    {
      id: "tap", tab: "Tap, bench & left garden", trade: "Plumber & mason",
      intro: "One wall tap, one flush wash pad, one floating bench and one small garden. Nothing else on the landing.",
      specs: [
        "<b>Tap:</b> ONE lockable ½\" brushed SS 304 or matte-black wall bib tap with hose thread, concealed supply, dry-accessible flush isolation valve box, backflow protection.",
        "<b>Height:</b> right stub ~22–26 in spout (R01, R03, R04, R05) — stack tap ~24 in, plaque ~5 ft, sconce above. Left C1-end ~18–22 in (R02, R06) for seated foot-wash from the bench end.",
        "<b>Wash pad:</b> ONE flush 2×3 ft dark flamed anti-skid granite pad replacing exactly one paving module, aligned to joint lines, no lip, 1:50 fall to a flush 450–600 mm removable SS 304 slot drain to a trapped wash-water drain. Zero shrines, troughs, basins, shelves or props.",
        "<b>Bench:</b> 17–18 in finished seat, 16–18 in usable depth, eased nose, 1% outward fall. ~75–80% of L–C1 (right-tap) or ~60–65% (left-tap). 30 mm dark flamed slab with 60 mm front edge, or teak / WPC cap, on a 100–150 mm recessed dark plinth.",
        "<b>Garden:</b> far left of L–C1 only. 12–16 in kerb on its own support with root barrier, ONE compact white frangipani clear of the canopy and footing, low white pentas / ixora, one warm uplight. No grass in paved zones."
      ],
      compares: [
        { title: "R01: bench vs seatless", a: { label: "With bench", id: "R01_V5" }, b: { label: "Seatless", id: "R01_V6" } },
        { title: "R04: bench (dusk) vs seatless (day)", a: { label: "With bench · dusk", id: "R04_V2" }, b: { label: "Seatless · day", id: "R04_V6" }, note: "Lighting differs between these two — compare the bench only." }
      ],
      extraViews: [
        { label: "Left C1-end tap (R02)", id: "R02_Z2" },
        { label: "Right-stub tap stack (NB1)", id: "NB_R01_FLUSH" },
        { label: "Bench & granite kerb (R01)", id: "R01_Z3" },
        { label: "Bench & plastered kerb (R03)", id: "R03_Z3" }
      ],
      checks: [
        "Mock up a bucket / kolam pot under the tap, a standing foot-wash and a parked scooter's mirrors before drilling.",
        "Pad sits fully on the level landing — not on the slope, not across the crest drain."
      ]
    },
    {
      id: "boards", tab: "Name boards & splash base", trade: "Owner final decisions",
      intro: "Choose where the family name goes, then choose the outside and inside wall bases. Real family names only; no fascia text.",
      specs: [
        "<b>Right-stub flush plaque</b> (labelled NB1 in the gallery — not a fascia sign): brushed SS 304 or dark slate at ~5 ft on the plain right stub. MUNIRATHINAM & / KALAVATI NILAYA.",
        "<b>NB2 twin-rod hanger:</b> two slim rigid rods from the soffit in front of R / stub, completely outside the gate plane and wicket swing, bottom edge ≥7 ft clear. Tape the soffit first.",
        "<b>NB3 recessed field:</b> one 12–15 mm recessed matte-charcoal plaster rectangle on the right stub at ~5 ft with satin SS letters. KANTAM NILAYAM.",
        "<b>NB4 pillar tablet:</b> compact vertical SS / charcoal tablet on narrow Pillar R — GOVINDAM only (too narrow for a long name).",
        "<b>NB5 low pier:</b> matching-material pier ~2.5–3.0 ft high at the garden corner, outside the car lane, brushed SS letters.",
        "<b>Outside base:</b> Series A 16 in matte-charcoal painted dado, or Series B 15 in flush dark flamed granite on permanent walls, pillars and right stub. Temp right wall always stays charcoal paint.",
        "<b>Inside base:</b> 16 in matte-charcoal dado (hides red-soil splash), or ~5 in flush grey granite skirting cut from leftover floor offcuts (no extra stone to buy)."
      ],
      boards: [
        { label: "Right-stub plaque", day: "NB_R01_FLUSH", dusk: "NB_R01_DUSK" },
        { label: "NB2 hanger", day: "NB_R06_HANGER", dusk: "NB_R06_DUSK" },
        { label: "NB3 recess", day: "NB_R05_RECESS", dusk: null },
        { label: "NB4 pillar tablet", day: "NB_R03_PILLAR", dusk: "NB_R03_DUSK" },
        { label: "NB5 pier · R03", day: "R03_V_NB5", dusk: "R03_DUSK_NB5" },
        { label: "NB5 pier · R04", day: null, dusk: "R04_V2" }
      ],
      compares: [
        { title: "Outside base on R01 (full approach)", a: { label: "A · 16 in charcoal dado", id: "R01_V6" }, b: { label: "B · 15 in dark granite", id: "R01_CMP_EXT_V6" } },
        { title: "Outside base on R01 (wall close-up)", a: { label: "A · charcoal dado", id: "R01_Z1" }, b: { label: "B · 15 in dark granite", id: "R01_CMP_EXT_Z1" } },
        { title: "Outside base on R04 (full front)", a: { label: "A · charcoal dado", id: "R04_CMP_EXT_V6" }, b: { label: "B · 15 in dark granite", id: "R04_V6" } },
        { title: "Outside base on R04 (bay close-up)", a: { label: "A · charcoal dado", id: "R04_CMP_EXT_Z2" }, b: { label: "B · 15 in dark granite", id: "R04_Z2" } },
        { title: "Inside base on R01", a: { label: "16 in charcoal dado", id: "R01_Z6" }, b: { label: "5 in grey offcut skirting", id: "R01_CMP_IN_BASE_ALT" } },
        { title: "Inside base on R02", a: { label: "16 in charcoal dado", id: "R02_Z6" }, b: { label: "5 in grey offcut skirting", id: "R02_CMP_IN_BASE_ALT" } },
        { title: "Inside base on R04", a: { label: "16 in charcoal dado", id: "R04_Z6" }, b: { label: "5 in grey offcut skirting", id: "R04_CMP_IN_BASE_ALT" } },
        { title: "Inside base on R05 (dusk)", a: { label: "16 in charcoal dado", id: "R05_DUSK_V_IN" }, b: { label: "5 in grey offcut skirting", id: "R05_DUSK_IN_BASE_ALT" } }
      ],
      checks: [
        "Tape the real widths of Pillar R and the right stub before choosing the board.",
        "If NB2: tape the soffit underside — bottom of board must clear ≥7 ft."
      ]
    }
  ],

  /* ---------- Section 7: decisions ---------- */
  decisions: [
    { key: "concept", label: "Concept", options: ["R04 Ashlar Rhythm", "R01 Calm Frame & Flutes", "R03 G1 Black & Teak", "R02 Courtyard Datum", "R05 Linear Band & Verticals"] },
    { key: "extBase", label: "Exterior base", options: ["Series A · 16 in matte-charcoal painted dado", "Series B · 15 in dark flamed granite skirting"] },
    { key: "inBase", label: "Inside base", options: ["16 in matte-charcoal dado", "~5 in grey granite offcut skirting"] },
    { key: "soffit", label: "Soffit paint", options: ["Warm walnut (#463122 target)", "Warm ivory (#E6D9C3 target)", "Flat charcoal (#2E3033 target)"] },
    { key: "gate", label: "Gate finish", options: ["G-A SS + teak + 2 SS bars", "G-B matte black + teak", "G-C SS + vertical teak", "G-D SS + charcoal + teak crown", "G-E SS + teak + black louvre crown", "G-F SS + teak + datum mid-rail"] },
    { key: "paving", label: "Paving pattern (outside)", options: ["P01 Classic Brick", "P04 Grid", "P06 Border + Corner", "P03 Basket Weave", "P02 Herringbone", "P05 Diagonal"] },
    { key: "bench", label: "Bench", options: ["Floating bench", "Seatless"] },
    { key: "board", label: "Name board", options: ["Right-stub flush plaque", "NB2 twin-rod hanger", "NB3 recessed field", "NB4 Pillar R tablet", "NB5 low pier"] }
  ],
  holdPoints: [
    "Water-tube the side-wall coping and both grooves onto L, C1, C2, R; mark the gate-rail datum.",
    "Tape the soffit underside at its lowest point and every light trim; confirm gate top ≤ soffit − 9 in.",
    "Trial pit / scan the C2–R threshold and the inside run-back strip before any cut.",
    "Survey road crown, wheel lines, walking path and outfall invert.",
    "Loaded-sedan toe & crest test on the formed slope before pouring PCC.",
    "Chalk the V-track line ≥4–5 in clear of inside C2, C1 and L faces.",
    "Wet-test real grey and black granite samples; decide calibrated blanks vs uncut.",
    "Mock up tap height with bucket / kolam pot, foot-wash stance and scooter sweep.",
    "Tape Pillar R and right-stub widths for the name board (and soffit height if NB2).",
    "Gate shop drawing: 3 hinges, unbroken rails, end stops, anti-lift, interlock, motor at C2, spare conduit R → C2.",
    "All sconce, downlight and tap conduits placed before plastering.",
    "Paint shade cards checked in daylight against the built house."
  ],

  /* ---------- Section 8: catalog filters ---------- */
  catalogFilters: [
    { key: "all", label: "All 62" },
    { key: "gold", label: "🏆 9 Dual-Gold" },
    { key: "heroes", label: "Heroes" },
    { key: "closeups", label: "Close-Ups" },
    { key: "dusk", label: "3000K Dusk" },
    { key: "ab", label: "A/B Studies" },
    { key: "nameboards", label: "Name Boards" },
    { key: "granite", label: "Granite" },
    { key: "archived", label: "Archived 79" }
  ],

  /* =====================================================================
   * V10 additions — interactive layer (all ESTIMATES, verify on site)
   * ===================================================================== */

  /* ---------- Originals: finished redesign + short stage labels for the wipe ---------- */
  originalsExtra: {
    "front": { short: ["Raw photo", "Untrimmed", "Trimmed"], finished: { id: "R04_V6", label: "Finished · R04 Ashlar Rhythm" }, camNote: "Render camera is lightly re-framed — the wipe is a before/after impression, not a measured overlay." },
    "approach": { short: ["Raw photo", "Civil-prep base"], finished: { id: "R01_V5", label: "Finished · R01 Calm Frame & Flutes" }, camNote: "Render camera is lightly re-framed — the wipe is a before/after impression, not a measured overlay." },
    "inside-wide": { short: ["Raw photo", "Civil-prep base"], finished: { id: "R05_V_IN", label: "Finished · R05 Linear Band & Verticals" }, camNote: "Render camera is lightly re-framed — the wipe is a before/after impression, not a measured overlay." },
    "inside-bays": { short: ["Raw photo", "Civil-prep base"], finished: { id: "R04_Z6", label: "Finished · R04 inside corridor" }, camNote: "The finished Z6 view is taken from a different inside viewpoint than the raw photo — compare materials and the empty pocket, not exact positions." }
  },

  /* ---------- Lightbox "hold to peek": render → matching raw site photo ---------- */
  peek: [
    { src: "img/inputs/01_original_front_base.jpg", label: "Raw front site photo", note: "Same front, raw site", ids: ["R03_V_NB5", "R03_DUSK_NB5", "R04_V2", "R04_V6", "R04_DUSK_V6", "R04_CMP_EXT_V6", "R04_CMP_SOFFIT_IVORY_V6", "R04_CMP_SOFFIT_CHARCOAL_V6"] },
    { src: "img/inputs/05_original_angle_from_left_road.jpg", label: "Raw road-left approach photo", note: "Same approach, raw site", ids: ["R01_V5", "R01_V6", "R01_DUSK_V5", "R01_DUSK_V6", "R01_CMP_EXT_V6", "R01_CMP_SOFFIT_CHARCOAL_V5"] },
    { src: "img/refs/site_new/NEW_05_inside_wide_clear.jpg", label: "Raw inside-wide courtyard photo", note: "Same courtyard, raw site", ids: ["R05_V_IN", "R05_DUSK_V_IN", "R05_CMP_IN_BASE_ALT", "R05_DUSK_IN_BASE_ALT", "R05_CMP_SOFFIT_CHARCOAL_IN", "R05_CMP_SOFFIT_WALNUT_IN"] },
    { src: "img/refs/site_new/NEW_08_inside_bays_person_scale.jpg", label: "Raw inside-bays photo (person scale)", note: "Same inside wall, different viewpoint", ids: ["R01_Z6", "R01_DUSK_Z6", "R01_CMP_IN_BASE_ALT", "R01_CMP_SOFFIT_CHARCOAL_Z6", "R01_CMP_SOFFIT_IVORY_Z6", "R01_CMP_GATE_BLACK_Z6", "R02_Z6", "R02_DUSK_Z6", "R02_CMP_IN_BASE_ALT", "R02_CMP_SOFFIT_CHARCOAL_Z6", "R02_CMP_SOFFIT_WALNUT_Z6", "R03_Z6", "R04_Z6", "R04_DUSK_Z6", "R04_CMP_IN_BASE_ALT", "R04_CMP_SOFFIT_IVORY_Z6", "R04_CMP_SOFFIT_CHARCOAL_Z6"] }
  ],

  /* ---------- Interactive anatomy map (pins measured on the real renders) ---------- */
  anatomy: {
    outside: {
      img: "R04_V6", label: "Outside front", count: 12,
      pins: [
        { n: 1, x: 47, y: 16.2, title: "Canopy 3-zone grooved fascia & drip", trades: ["Mason", "Painter"], proof: "R04_Z7", jump: { trade: "canopy" },
          what: "Build the canopy edge as a 3-zone plastered fascia: warm-ivory top and bottom bands, a recessed horizontally grooved matte-charcoal centre, and a continuous drip groove on the underside so rain never runs back onto the soffit.",
          whatTa: "கேனோப்பி விளிம்பை 3 பகுதி பிளாஸ்டர் ஃபேசியாவாக கட்டவும்: மேல்-கீழ் ஐவரி பட்டைகள், நடுவில் கிடைமட்ட குரூவ் உள்ள மேட் சார்கோல் பகுதி, மழைநீர் சாஃபிட்டுக்குத் திரும்பாமல் இருக்க அடியில் தொடர்ச்சியான டிரிப் குரூவ்.",
          dims: ["3 zones: ivory band · grooved matte-charcoal centre · ivory band", "Continuous underside drip groove along the full front edge", "Charcoal centre target #2B2A28 (taupe-charcoal on R02)"],
          never: "Never clad the fascia with wood slats, ACP sheet, LED strips or backlit lettering — no fascia signage at all.",
          neverTa: "ஃபேசியாவில் மரப் பட்டை, ACP ஷீட், LED ஸ்ட்ரிப், பின்னொளி எழுத்து எதுவும் வேண்டாம் — ஃபேசியாவில் பெயர் பலகை கூடாது." },
        { n: 2, x: 61.5, y: 20.3, title: "Plain-plastered painted soffit & 2-1-3-1 fixed downlights", trades: ["Electrician", "Painter"], proof: "R04_DUSK_Z7", jump: { trade: "canopy" },
          what: "Keep the canopy underside plain: smooth cement plaster, flat rolled paint (walnut by default on R04) and 7 fixed cast-in 3000K downlights grouped 2-1-3-1 over the outside (1-3-1-2 inside).",
          whatTa: "கேனோப்பி அடிப்பகுதி சாதாரணமாக: மென்மையான சிமெண்ட் பூச்சு, ரோலர் பெயிண்ட் (R04-க்கு வால்நட்), வெளியே 2-1-3-1 குழுவாக 7 நிலையான 3000K டவுன்லைட் (உள்ளே 1-3-1-2).",
          dims: ["Outside 7 downlights: 2 · 1 · 3 · 1 (inside 1 · 3 · 1 · 2)", "Warm 3000K, cast-in; conduits placed before plastering", "Lowest soffit or light trim ≥ 9 in above the gate top"],
          never: "Never add a false ceiling, timber slats, cove LEDs or extra fittings, and never let a light trim hang lower than gate top + 9 in.",
          neverTa: "ஃபால்ஸ் சீலிங், மரப் பட்டை, கோவ் LED, கூடுதல் விளக்கு எதுவும் வேண்டாம்; எந்த லைட் டிரிம்மும் கேட் மேலிருந்து 9 இன்ச்சுக்குள் தொங்கக் கூடாது." },
        { n: 3, x: 40.6, y: 40, title: "Built RCC pillars L / C1 / C2 / R & plaster collars", trades: ["Mason"], proof: "R04_Z2", jump: { href: "#R04", label: "R04 mestri spec" },
          what: "Keep the 4 built RCC pillars L / C1 / C2 / R exactly where they are. Plaster them smooth ivory; on R04 form three horizontal collar grooves near the top with beads. One matte-black up/down sconce on each outside pillar face.",
          whatTa: "கட்டிய 4 RCC தூண்கள் L / C1 / C2 / R அப்படியே. மென்மையான ஐவரி பூச்சு; R04-ல் மேலே பீட் வைத்து 3 கிடைமட்ட காலர் குரூவ். ஒவ்வொரு தூணின் வெளி முகத்திலும் ஒரு மேட் கருப்பு அப்/டவுன் சுவர் விளக்கு.",
          dims: ["Collar grooves (W-V) 10–12 mm wide × 8–10 mm deep, levelled off the datum", "Pillar foot wraps in the same base as the walls (Series B granite on R04)", "Sconce conduit in before plastering"],
          never: "Never saw-cut grooves into RCC, never thicken or re-shape a pillar, and never hang a tap, motor or box on an inside pillar face.",
          neverTa: "RCC தூணில் ரம்பத்தால் குரூவ் வெட்டக் கூடாது; தூணை தடிமனாக்கவோ வடிவம் மாற்றவோ கூடாது; உள் முகத்தில் குழாய், மோட்டார், பெட்டி எதுவும் கூடாது." },
        { n: 4, x: 31, y: 43, title: "Bay L–C1 — max 1 straight bead-formed plaster move", trades: ["Mason"], proof: "R04_Z2", jump: { href: "#R04", label: "R04 mestri spec" },
          what: "One plaster move only: flush single-tone ashlar V-grooves formed with beads on a snapped string grid — 300 mm courses first, then 900 mm staggered half-bond verticals.",
          whatTa: "ஒரு பேக்கு ஒரே ஒரு பிளாஸ்டர் டிசைன்: கயிறு கட்டி கிரிட் போட்டு பீட் வைத்து ஒரே நிற ஆஷ்லர் V-குரூவ் — முதலில் 300 மிமீ கிடை வரிசைகள், பிறகு 900 மிமீ அரை-பாண்ட் செங்குத்து.",
          dims: ["Blocks ~900 × 300 mm, staggered half-bond", "V-grooves 10–12 mm wide × 8–10 mm deep", "Groove field stops cleanly at the coping and the 15 in skirting"],
          never: "Never tint individual blocks, add a second relief or frame in the same bay, or put LEDs in a groove.",
          neverTa: "தனித் தனி பிளாக்குக்கு வேறு நிறம் வேண்டாம்; அதே பேயில் இரண்டாவது டிசைன் / ஃபிரேம் கூடாது; குரூவில் LED கூடாது." },
        { n: 5, x: 47.5, y: 43, title: "Bay C1–C2 — contrasting quiet second bay", trades: ["Mason", "Painter"], proof: "R04_DUSK_Z2", jump: { href: "#R04", label: "R04 mestri spec" },
          what: "The quiet contrasting bay: a smooth greige-taupe field inside a flat 65 mm warm-ivory border, with a chamfered top drip.",
          whatTa: "அமைதியான மாறுபட்ட பே: 65 மிமீ ஐவரி பார்டருக்குள் மென்மையான கிரேஜ்-டோப் நிறத் தளம், மேலே சாய்வு டிரிப்.",
          dims: ["Border 65 mm wide, ≤ 15 mm proud", "Field colour target #B8A792 — check the dealer card in daylight", "Border battens fixed from the datum, equal margins"],
          never: "Never let the greige read pink or grey, never more than 15 mm proud, never a second pattern inside the field.",
          neverTa: "கிரேஜ் நிறம் இளஞ்சிவப்பாகவோ சாம்பலாகவோ தெரியக் கூடாது; 15 மிமீக்கு மேல் வெளியே வரக் கூடாது; தளத்துக்குள் வேறு டிசைன் கூடாது." },
        { n: 6, x: 27, y: 34.2, title: "One-level weathered coping ~6.0 ft after 1-course trim", trades: ["Mason"], proof: "R01_Z1", jump: { href: "#heights", label: "Heights & datum rules" },
          what: "Trim one top block course, then cast a weathered coping so every wall top — both bays and the right stub — lands on ONE level plane.",
          whatTa: "மேல் ஒரு வரிசை பிளாக் குறைக்கவும்; பிறகு சாய்வு கோப்பிங் போட்டு இரு பேக்கள், வலது ஸ்டப் எல்லாவற்றின் மேல் பகுதியும் ஒரே லெவல் தளத்தில் வர வேண்டும்.",
          dims: ["Remove 1 block course (~8 in)", "Coping build-up 2–3 in with top fall + underside drip", "Coping top ~6.0 ft (~72 in) above the gate-rail datum"],
          never: "Never step the coping between bays and never set it by eye from a render — water-tube it from the datum.",
          neverTa: "பேக்களுக்கு இடையே கோப்பிங் படி போல் மாறக் கூடாது; ரெண்டரைப் பார்த்து கண்ணால் வைக்கக் கூடாது — டேட்டத்திலிருந்து தண்ணீர் டியூப் லெவல்." },
        { n: 7, x: 62, y: 32.3, title: "~15 ft single-leaf sliding gate + 10–14 in proud crown", trades: ["Gate Fabricator"], proof: "R04_Z7", jump: { trade: "gate" },
          what: "One continuous single-leaf sliding gate across C2–R, standing 10–14 in proud of the coping. On R04 (G-D) the proud top is a warm oiled-teak band over charcoal slats in a brushed SS 304 frame.",
          whatTa: "C2–R முழுவதும் ஒரே நீண்ட நகரும் கேட், கோப்பிங்கை விட 10–14 இன்ச் உயரமாக. R04 (G-D): பிரஷ்டு SS 304 ஃபிரேம், சார்கோல் பட்டைகள், மேலே தேக்கு பட்டை.",
          dims: ["Clear opening ~15 ft (C2–R)", "Leaf ~7.0–7.1 ft above the dead-level rail", "Gate top ≤ lowest soffit / light trim − 9 in over the whole stroke"],
          never: "Never add a floor post, a second leaf or a swing gate, and never fix the leaf height before taping the soffit.",
          neverTa: "தரையில் போஸ்ட், இரண்டாவது கதவு, திறக்கும் (ஸ்விங்) கேட் கூடாது; சாஃபிட்டை அளக்கும் முன் கேட் உயரம் முடிவு செய்யக் கூடாது." },
        { n: 8, x: 74.3, y: 44, title: "Nested ~3 ft hinged wicket — 3 hinges, zero floor post", trades: ["Gate Fabricator"], proof: "NB_R03_PILLAR", jump: { trade: "gate" },
          what: "A ~3 ft hinged wicket nested in the right end of the leaf, same infill, slim SS seam, hung on 3 heavy hinges fixed to the moving right stile.",
          whatTa: "கேட்டின் வலது முனையில் ~3 அடி சிறிய கதவு (விக்கெட்), அதே டிசைன், மெல்லிய SS இணைப்பு; நகரும் வலது ஸ்டைலில் 3 கனமான கீல்கள்.",
          dims: ["Width ~3 ft; 48 in pull; mortise latch / lock", "Unbroken top & bottom rails; eased low step-over sill", "Wicket-closed interlock stops the motor"],
          never: "Never hinge the wicket off a fixed pillar or floor post, never break the top rail, and never drop the wicket head below the teak crown.",
          neverTa: "விக்கெட்டை நிலையான தூணிலோ தரை போஸ்டிலோ கீல் போடக் கூடாது; மேல் ரெயிலை உடைக்கக் கூடாது; விக்கெட் மேல் பகுதி தேக்கு கிரவுனுக்குக் கீழே இறங்கக் கூடாது." },
        { n: 9, x: 82.6, y: 47.3, title: "Lockable wall bib tap + flush 2×3 ft dark granite wash pad", trades: ["Plumber", "Stone Mason"], proof: "NB_R01_FLUSH", jump: { trade: "tap" },
          what: "One lockable wall bib tap on the right stub, over ONE flush 2×3 ft dark flamed granite wash pad that replaces exactly one paving module.",
          whatTa: "வலது ஸ்டப்பில் ஒரே ஒரு பூட்டக்கூடிய சுவர் குழாய்; அதன் கீழ் ஒரு பேவிங் மாட்யூலுக்கு பதிலாக தரையோடு சமமான 2×3 அடி கருப்பு ஃபிளேம்டு கிரானைட் வாஷ் பேட்.",
          dims: ["Spout ~22–26 in above the landing (right stub)", "Pad 2×3 ft, aligned to joint lines, no lip, 1:50 fall", "Flush 450–600 mm SS 304 slot drain to a trapped wash-water drain"],
          never: "Never put the pad on the slope or across the crest drain, and never add a basin, trough, shelf or shrine.",
          neverTa: "வாஷ் பேட்டை சரிவிலோ மேல் வடிகால் மேலோ வைக்கக் கூடாது; பேசின், தொட்டி, அலமாரி, சிறு கோவில் எதுவும் சேர்க்கக் கூடாது." },
        { n: 10, x: 94, y: 42, title: "Temporary right warehouse wall — plain ivory paint + 1 sconce", trades: ["Painter", "Electrician"], proof: "R04_DUSK_V6", jump: { trade: "canopy" },
          what: "Treat the angled right warehouse wall as temporary: warm-ivory economical paint, a matching charcoal painted base and one matte-black up/down sconce. Leave the square vent untouched.",
          whatTa: "சாய்ந்த வலது கிடங்கு சுவர் தற்காலிகம்: ஐவரி எகனாமி பெயிண்ட், சார்கோல் பெயிண்ட் கீழ் பட்டை, ஒரு மேட் கருப்பு அப்/டவுன் சுவர் விளக்கு. சதுர வென்ட்டைத் தொடக் கூடாது.",
          dims: ["Paint only — no plaster grooves", "Charcoal base at the same level line as the main walls", "1 sconce (the 6th outside sconce)"],
          never: "Never add grooves, stone, plumbing or motor loads to a wall that will come down.",
          neverTa: "இடிக்கப்போகும் சுவரில் குரூவ், கல், பைப், மோட்டார் எதுவும் வைக்கக் கூடாது." },
        { n: 11, x: 45, y: 72, title: "2×3 ft flamed granite ramp, ≥ 4 ft landing, dual drains & 3 ft walking strip", trades: ["Stone Mason"], proof: "G_P01_CLOSE", jump: { trade: "paving" },
          what: "2×3 ft salt-and-pepper flamed grey granite with matte-black borders (P01 Classic Brick), a ≥ 4 ft dead-level landing at the gate, the slope after it, two flush SS slot drains and a separate ~3 ft walking strip to the wicket.",
          whatTa: "கருப்பு பார்டருடன் 2×3 அடி உப்பு-மிளகு சாம்பல் ஃபிளேம்டு கிரானைட் (P01); கேட்டில் குறைந்தது 4 அடி சம லெவல் லேண்டிங், அதன் பின் சரிவு, தரையோடு சமமான 2 SS ஸ்லாட் வடிகால், விக்கெட்டுக்கு ~3 அடி தனி நடைபாதை.",
          dims: ["Module 609.6 × 914.4 mm; outside stone 30–40 mm flamed", "Landing ≥ 4 ft with 1–1.5% fall to the crest drain", "Slope ~2.0–2.3 ft rise over ~8–11.5 ft run", "Walking strip ~914 mm (~3 ft), bush-hammered"],
          never: "Never pour PCC before the loaded-sedan toe & crest test, and never let grid joints jog across the crest drain.",
          neverTa: "முழு லோடு கார் சோதனைக்கு முன் PCC ஊற்றக் கூடாது; மேல் வடிகாலைத் தாண்டும் இடத்தில் ஜாயிண்ட் கோடு விலகக் கூடாது." },
        { n: 12, x: 5.8, y: 57.3, title: "Compact left frangipani garden & low pier name board", trades: ["Mason"], proof: "R01_Z3", jump: { trade: "tap" },
          what: "A compact garden at the far left of L–C1 only: a kerb on its own support with a root barrier, one compact white frangipani and low white shrubs. On R04 the family name sits on an NB5 low pier at the garden corner, outside the car lane.",
          whatTa: "L–C1 இடது ஓரத்தில் மட்டும் சிறிய தோட்டம்: தனி அடித்தளத்தில் கர்ப், வேர் தடுப்பு, ஒரு சிறிய வெள்ளை ஃபிராஞ்சிபானி, தாழ்ந்த வெள்ளைச் செடிகள். R04-ல் பெயர் தோட்ட மூலையில் NB5 தாழ்ந்த தூணில் — கார் பாதைக்கு வெளியே.",
          dims: ["Kerb 12–16 in high, root barrier", "NB5 pier ~2.5–3.0 ft, granite-capped, brushed SS letters", "1 warm uplight; no grass in paved zones"],
          never: "Never plant in the car lane or under the canopy footing, and never let roots reach the wall foundation.",
          neverTa: "கார் பாதையிலோ கேனோப்பி அடித்தளத்தின் கீழோ செடி வைக்கக் கூடாது; வேர்கள் சுவர் அடித்தளத்தை அடையக் கூடாது." }
      ]
    },
    inside: {
      img: "R04_Z6", label: "Inside courtyard", count: 5,
      pins: [
        { n: 13, x: 45, y: 55, title: "Continuous 2 horizontal grooves transferred by water-tube", trades: ["Mason"], proof: "R01_Z6", jump: { href: "#heights", label: "Heights & datum rules" },
          what: "Carry the two existing horizontal grooves of the built side wall continuously round Pillar L across the inside faces of L–C1 and C1–C2 — levels transferred by water-tube, never by eye.",
          whatTa: "கட்டிய பக்கச் சுவரின் 2 கிடைமட்ட குரூவ்களை L தூணைச் சுற்றி L–C1, C1–C2 உள் முகங்களில் தொடர்ச்சியாகக் கொண்டு வரவும் — லெவல் தண்ணீர் டியூப் லெவலால், கண்ணால் அல்ல.",
          dims: ["2 grooves at exactly the side-wall groove levels", "Formed with horizontal beads in the fresh skim", "Line runs unbroken past every pillar"],
          never: "Never eyeball or saw-cut these grooves, and never let the line step or break at a pillar.",
          neverTa: "இந்த குரூவ்களை கண்ணால் வைக்கவோ ரம்பத்தால் வெட்டவோ கூடாது; தூணில் கோடு படி போல் மாறவோ உடையவோ கூடாது." },
        { n: 14, x: 72, y: 47, title: "Empty sliding-gate pocket — zero inside sconces, taps, pipes or boxes", trades: ["Electrician", "Plumber"], proof: "R04_DUSK_Z6", jump: { trade: "gate" },
          what: "This is where the open gate parks. The inside faces of L, C1, L–C1 and C1–C2 stay completely bare — the 1-3-1-2 canopy downlights light the inside.",
          whatTa: "திறந்த கேட் இங்கே வந்து நிற்கும். L, C1, L–C1, C1–C2 உள் முகங்கள் முழுக்க காலியாக — உள் சுவரில் லைட்/டேப் எதுவும் வைக்கக் கூடாது; உள்ளே 1-3-1-2 டவுன்லைட் போதும்.",
          dims: ["Run-back strip ~2.0–2.5 ft wide behind L–C1 and C1–C2", "0 inside sconces · 0 taps · 0 pipes · 0 boxes · 0 plaques", "Trial-pit the strip before any cut"],
          never: "Never fix a sconce, tap, pipe, switch box, plaque, motor or hose reel anywhere in the pocket.",
          neverTa: "பாக்கெட்டில் எங்கும் சுவர் விளக்கு, குழாய், பைப், ஸ்விட்ச் பெட்டி, பலகை, மோட்டார், ஹோஸ் ரீல் எதுவும் பொருத்தக் கூடாது." },
        { n: 15, x: 50, y: 79.3, title: "Flush SS 304 floor V-track — ≥ 4–5 in clear of ALL 3 inside pillar faces", trades: ["Gate Fabricator", "Stone Mason"], proof: "R03_Z6", jump: { trade: "gate" },
          what: "A flush SS 304 floor V-track bedded on an engineered ground beam, set out by chalk line ≥ 4–5 in clear of the finished inside faces of all three pillars C2, C1 and L.",
          whatTa: "கிரவுண்ட் பீம் மேல் தரையோடு சமமாக SS 304 V-ட்ராக்; சாக் கோடு போட்டு 3 தூண்களில் இருந்தும் (C2, C1, L) முடிந்த உள் முகத்திலிருந்து 4–5 இன்ச் இடைவெளி.",
          dims: ["Clearance ≥ 4–5 in from C2, C1 and L (count plaster, skirting, handle)", "Ground beam ~300 × 300 mm allowance", "Chalk the line BEFORE cutting floor granite"],
          never: "Never let the track hug a pillar foot — the R04_Z6 and R03_Z6 renders draw it too tight. Build to the redline.",
          neverTa: "டிராக் தூண் அடியை ஒட்டிச் செல்லக் கூடாது — R04_Z6, R03_Z6 ரெண்டர்களில் மிக நெருக்கமாக வரைந்துள்ளது. சிவப்புக் குறிப்புப்படி கட்டவும்." },
        { n: 16, x: 29.5, y: 33, title: "Inside C2 jamb — structural upper guide rollers & gate motor", trades: ["Gate Fabricator", "Electrician"], proof: "R02_Z6", jump: { trade: "gate" },
          what: "Upper guide rollers on verified structural support at the inside C2 jamb, with the default gate motor beside it so the rack stays engaged over the full stroke.",
          whatTa: "உள் C2 ஜாம்பில் உறுதியான அமைப்பில் மேல் கைடு ரோலர்கள்; அருகே கேட் மோட்டார் — முழு நகர்விலும் ராக் இணைந்திருக்க வேண்டும்.",
          dims: ["Motor at inside C2; supply / control box stays inside right stub R", "Spare conduit R → C2 buried before paving", "Independent end stops, anti-lift, manual release, photocells"],
          never: "Never carry the guides on a floor post, and never place the motor where the rack can run off the pinion.",
          neverTa: "கைடுகளுக்கு தரை போஸ்ட் கூடாது; ராக் பினியனை விட்டு விலகும் இடத்தில் மோட்டார் வைக்கக் கூடாது." },
        { n: 17, x: 42, y: 75.5, title: "Inside base — 16 in matte charcoal dado OR 5 in grey granite offcut", trades: ["Painter", "Stone Mason"], proof: "R04_CMP_IN_BASE_ALT", jump: { trade: "boards" },
          what: "Choose one inside base and run it at one level line: a 16 in matte-charcoal painted dado (hides red-soil splash) OR a ~5 in flush grey granite skirting cut from floor offcuts.",
          whatTa: "உள் அடிப்பகுதிக்கு ஒன்றைத் தேர்ந்து ஒரே லெவல் கோட்டில்: 16 இன்ச் மேட் சார்கோல் பெயிண்ட் டாடோ (சிவப்பு மண் தெறிப்பை மறைக்கும்) அல்லது தரை கிரானைட் மிச்சத் துண்டுகளில் ~5 இன்ச் ஸ்கர்டிங்.",
          dims: ["Dado 16 in (15–18 in band)", "Offcut skirting ~5 in, flush, from leftover floor stone", "One continuous level line on every inside face"],
          never: "Never mix dado heights between bays, and never buy extra stone for the 5 in skirting — use the floor offcuts.",
          neverTa: "பேக்களுக்கு இடையே டாடோ உயரம் மாறக் கூடாது; 5 இன்ச் ஸ்கர்டிங்குக்கு புதிய கல் வாங்க வேண்டாம் — தரை மிச்சத் துண்டுகளைப் பயன்படுத்தவும்." }
      ]
    }
  },

  /* ---------- 5-concept head-to-head matrix ---------- */
  matrix: {
    cols: [
      { k: "lc1", label: "L–C1 bay move" }, { k: "c1c2", label: "C1–C2 bay move" }, { k: "pillars", label: "Pillars" },
      { k: "gate", label: "Gate" }, { k: "base", label: "Default base" }, { k: "tap", label: "Tap side" },
      { k: "board", label: "Name board" }, { k: "maint", label: "Maintenance" }, { k: "gold", label: "Dual-Gold" }, { k: "best", label: "Best for" }
    ],
    rows: {
      R04: { lc1: "Flush ashlar V-grooves ~900×300 mm", c1c2: "Greige field in 65 mm ivory border", pillars: "Triple collar grooves", gate: "G-D SS + charcoal slats + teak crown", base: "Series B · 15 in granite", tap: "Right stub", board: "NB5 low pier", maint: "Granite base: scrub, no repaint", best: "A crisp architectural front; the top-scored family" },
      R01: { lc1: "One raised ivory frame", c1c2: "Vertical flutes at 100–150 mm", pillars: "Plain, on a charcoal boot", gate: "G-A SS + teak + 2 SS bars", base: "Series A · 16 in dado", tap: "Right stub", board: "Right-stub flush plaque", maint: "Painted dado: periodic touch-up", best: "The quietest, most timeless front; simplest set-out" },
      R03: { lc1: "Vertical U-grooves ~150 mm", c1c2: "≤ 3 broad offset V-groove fields", pillars: "45 mm charcoal reveal", gate: "G-B matte black + teak", base: "Series A · 16 in dado", tap: "Right stub", board: "NB4 Pillar R tablet (NB5 alt)", maint: "Painted dado: periodic touch-up", best: "Bold black-and-teak contrast" },
      R02: { lc1: "2 grooves carried from the built side wall", c1c2: "12–15 mm recessed greige panel", pillars: "20 mm central charcoal reveal", gate: "G-F SS + teak + datum mid-rail", base: "Series B · 15 in granite", tap: "Left · C1 end (seated foot-wash)", board: "NB2 twin-rod hanger", maint: "Granite base: scrub, no repaint", best: "Tying to the built side wall; seated foot-wash" },
      R05: { lc1: "Horizontal V-grooves ~100 mm, upper ~60%", c1c2: "Smooth ivory + 300 mm charcoal strip", pillars: "Plain, on a charcoal boot", gate: "G-C SS + vertical teak slats", base: "Series A · 16 in dado", tap: "Right stub", board: "NB3 recessed field", maint: "Painted dado: periodic touch-up", best: "A vertical-teak gate and a calm inside courtyard" }
    }
  },

  /* ---------- Tape & water-tube calculator (defaults are ESTIMATES) ---------- */
  calculator: {
    nb2Drop: 10,
    inputs: [
      { k: "soffit", label: "Gate-rail datum → lowest canopy soffit underside", ta: "கேட் ரெயில் டேட்டத்திலிருந்து சாஃபிட் அடிப்பகுதி (மிகத் தாழ்ந்த இடம்)", unit: "in", def: 96, step: 0.5 },
      { k: "coping", label: "Gate-rail datum → trimmed level coping top", ta: "டேட்டத்திலிருந்து குறைத்த கோப்பிங் மேல் பகுதி", unit: "in", def: 72, step: 0.5 },
      { k: "gate", label: "Planned gate leaf height above rail", ta: "ரெயிலிலிருந்து திட்டமிட்ட கேட் உயரம்", unit: "in", def: 84, step: 0.5 },
      { k: "opening", label: "Clear gate opening C2–R", ta: "C2–R தெளிவான கேட் திறப்பு அகலம்", unit: "ft", def: 15.0, step: 0.05 },
      { k: "pocket", label: "Inside gate-pocket length behind L–C2", ta: "L–C2 பின்னால் உள் கேட் பாக்கெட் நீளம்", unit: "ft", def: 16.5, step: 0.05 },
      { k: "rise", label: "Net road-to-landing vertical rise", ta: "ரோடு முதல் லேண்டிங் வரை செங்குத்து உயர்வு", unit: "ft", def: 2.15, step: 0.05 },
      { k: "run", label: "Ramp horizontal run after the ≥ 4 ft landing", ta: "4 அடி லேண்டிங்குக்குப் பின் சரிவின் கிடை நீளம்", unit: "ft", def: 10.5, step: 0.1 }
    ]
  },

  /* ---------- Owner moodboard: decision option → dual-approved proof ID ---------- */
  moodboard: {
    concept: { "R04 Ashlar Rhythm": "R04_V6", "R01 Calm Frame & Flutes": "R01_V5", "R03 G1 Black & Teak": "R03_V_NB5", "R02 Courtyard Datum": "R02_Z2", "R05 Linear Band & Verticals": "R05_V_IN" },
    extBase: {
      "Series A · 16 in matte-charcoal painted dado": { R01: "R01_V6", _: "R04_CMP_EXT_V6" },
      "Series B · 15 in dark flamed granite skirting": { R01: "R01_CMP_EXT_V6", _: "R04_V6" }
    },
    inBase: {
      "16 in matte-charcoal dado": { R01: "R01_Z6", R02: "R02_Z6", R05: "R05_V_IN", _: "R04_Z6" },
      "~5 in grey granite offcut skirting": { R01: "R01_CMP_IN_BASE_ALT", R02: "R02_CMP_IN_BASE_ALT", R05: "R05_CMP_IN_BASE_ALT", _: "R04_CMP_IN_BASE_ALT" }
    },
    soffit: {
      "Warm walnut (#463122 target)": { R01: "R01_Z6", R02: "R02_CMP_SOFFIT_WALNUT_Z6", R05: "R05_CMP_SOFFIT_WALNUT_IN", _: "R04_Z7" },
      "Warm ivory (#E6D9C3 target)": { R01: "R01_CMP_SOFFIT_IVORY_Z6", R02: "R02_Z6", R05: "R05_V_IN", _: "R04_CMP_SOFFIT_IVORY_Z7" },
      "Flat charcoal (#2E3033 target)": { R01: "R01_CMP_SOFFIT_CHARCOAL_Z6", R02: "R02_CMP_SOFFIT_CHARCOAL_Z6", R03: "R03_Z6", R05: "R05_CMP_SOFFIT_CHARCOAL_IN", _: "R04_CMP_SOFFIT_CHARCOAL_Z7" }
    },
    gate: {
      "G-A SS + teak + 2 SS bars": "R01_Z6", "G-B matte black + teak": "R01_CMP_GATE_BLACK_Z6", "G-C SS + vertical teak": "R05_V_IN",
      "G-D SS + charcoal + teak crown": "R04_Z2", "G-E SS + teak + black louvre crown": null, "G-F SS + teak + datum mid-rail": "R04_CMP_GATE_TEAK_Z2"
    },
    paving: { "P01 Classic Brick": "G_P01_CLOSE", "P04 Grid": "G_P04_CLOSE", "P06 Border + Corner": null, "P03 Basket Weave": null, "P02 Herringbone": null, "P05 Diagonal": null },
    board: { "Right-stub flush plaque": "NB_R01_FLUSH", "NB2 twin-rod hanger": "NB_R06_HANGER", "NB3 recessed field": "NB_R05_RECESS", "NB4 Pillar R tablet": "NB_R03_PILLAR", "NB5 low pier": { R04: "R04_V2", _: "R03_V_NB5" } },
    bench: { "Floating bench": { R04: "R04_V2", R03: "R03_Z3", _: "R01_V5" }, "Seatless": { R04: "R04_V6", _: "R01_V6" } }
  },

  /* ---------- Focused print handouts ---------- */
  printModes: [
    { mode: "civil", t: "Selected concept + civil & plaster mestri", d: "Heights, taped values, civil prep, chosen concept zones / steps / redlines, D2 sheet · 4–6 pp", trades: ["Mason", "Painter"] },
    { mode: "gate", t: "Gate & track fabricator", d: "Gate spec, ≥ 4–5 in V-track redline, C2 motor & guides, safety, A/B photos · 2–3 pp", trades: ["Gate Fabricator"] },
    { mode: "granite", t: "Granite & drainage mason", d: "D1 sheet, 6-pattern waste table, drains, walking strip, wet-test hold point · 2–3 pp", trades: ["Stone Mason"] },
    { mode: "mep", t: "Plumber, electrician & painter", d: "Flush tap pad, 2-1-3-1 / 1-3-1-2 3000K, 6 outside / 0 inside sconces, soffit paint, plain temp wall · 2–3 pp", trades: ["Plumber", "Electrician", "Painter"] },
    { mode: "signoff", t: "Owner final sign-off sheet", d: "Live choices, moodboard & taped measurements · 1–2 pp", trades: [] },
    { mode: "all", t: "Complete design book", d: "All concepts and all trades", trades: [] }
  ],

  /* ---------- Tamil (தமிழ்) mestri lines — shown with the EN + தமிழ் toggle ---------- */
  ta: {
    rules: [
      "எல்லா உயரத்துக்கும் ஒரே டேட்டம்: கேட் வாசலில் முடிந்த, சம லெவல் கேட் ரெயில் / லேண்டிங். பக்கச் சுவர் கோப்பிங் மற்றும் 2 குரூவ்களை தண்ணீர் டியூப் லெவலால் L, C1, C2, R எல்லா தூணிலும் பென்சிலால் குறித்த பிறகுதான் எதையும் வெட்ட வேண்டும். ரெண்டரைப் பார்த்து உயரத்தை கண்ணால் கணிக்கக் கூடாது.",
      "வாசல் வெட்டுக்கு முன் சோதனைக் குழி: C2–R-ல் ~8–9 இன்ச் தரை வெட்டும், உள் ~2.0–2.5 அடி ரன்-பேக் பட்டையும் கம்பி இல்லாத பிளாக் / மண்ணுக்கு மட்டும். பிளிந்த் பீம், டை பீம், அடித்தளம் அல்லது பைப் தென்பட்டால் — வேலையை நிறுத்தி சைட் இன்ஜினியரை அழைக்கவும்.",
      "தரையோடு சமமாக SS 304 V-ட்ராக் — 3 தூண்களில் இருந்தும் (C2, C1, L) 4–5 இன்ச் இடைவெளி (பூச்சு, ஸ்கர்டிங், கைப்பிடி சேர்த்து). கிரானைட் வெட்டும் / பதிக்கும் முன் நேரான சாக் கோடு அடிக்கவும்.",
      "கேட் பாக்கெட் முழுக்க காலி: L, C1, L–C1, C1–C2 உள் சுவரில் லைட்/டேப் எதுவும் வைக்கக் கூடாது — மோட்டார், பலகை, பைப், ஹோஸ் ரீல் கூட இல்லை. மோட்டார் உள் C2 ஜாம்பில்; உள் பகுதிக்கு 7 டவுன்லைட் (1-3-1-2) போதும்.",
      "குரூவ் பிளாஸ்டரில் உருவாக்குவது, வெட்டுவது அல்ல: ஈரப் பூச்சில் PVC / அலுமினிய பிளாஸ்டர் குரூவ் பீட், ஸ்ட்ரெய்ட் எட்ஜ் வைத்து உருவாக்கவும். RCC / பிளாக்கை ரம்பத்தால் வெட்டக் கூடாது. ஒரு பேக்கு ஒரே ஒரு டிசைன். குரூவில் LED கூடாது.",
      "லேண்டிங்கில் ஒரே ஒரு சமமான வாஷ் பேட்: குழாய்க்கு கீழ் ஒரு பேவிங் மாட்யூலுக்கு பதிலாக 2×3 அடி கருப்பு ஃபிளேம்டு கிரானைட், ஜாயிண்ட் கோட்டுக்கு நேராக, விளிம்பு இல்லாமல்; 1:50 சாய்வில் 450–600 மிமீ SS 304 ஸ்லாட் வடிகாலுக்கு. சரிவிலோ மேல் வடிகால் மேலோ வைக்கக் கூடாது.",
      "தற்காலிக வலது சுவர் சாதாரணமாக: ஐவரி எகனாமி பெயிண்ட், சார்கோல் கீழ் பட்டை, ஒரு மேட் கருப்பு சுவர் விளக்கு, சதுர வென்ட் அப்படியே. குரூவ், கல், பைப், மோட்டார் எதுவும் வேண்டாம் — இந்தச் சுவர் பின்னர் இடிக்கப்படும்."
    ],
    prep: {
      "front": [
        "இரு முன் பேக்களிலும் நிரந்தர வலது ஸ்டப்பிலும் மேல் ஒரு வரிசை பிளாக் குறைக்கவும் (~8 இன்ச்) — 2–3 இன்ச் கோப்பிங் சேர்த்து எல்லா கோப்பிங்கும் கேட் ரெயில் டேட்டத்திலிருந்து ~6.0 அடியில் ஒரே லெவலில் முடிய வேண்டும்.",
        "சோதனைக் குழி / ஸ்கேனில் கம்பி இல்லாத பிளாக் அல்லது மண் என உறுதியான பின் மட்டும் C2–R-ல் கீழ் வாசல் வரிசையை (~8–9 இன்ச்) வெட்டவும். பிளிந்த் பீம் / அடித்தளம் வந்தால் சைட் இன்ஜினியரிடம் கேட்கவும்.",
        "சரிவு, லேண்டிங் அளவெடுக்க முன்பக்கத்திலிருந்து இடிபாடு, மண் குவியல்களை அகற்றவும்."
      ],
      "approach": [
        "PCC-க்கு முன் ரோடு கிரவுன், இரு சக்கரக் கோடுகள், நடைபாதை, வடிகால் வெளியேற்ற லெவல் அளவெடுக்கவும்.",
        "கேட் கோட்டில் குறைந்தது 4 அடி சம லெவல் லேண்டிங்; சரிவு (~2.0–2.3 அடி உயர்வு, மதிப்பீடு) அதற்குப் பிறகுதான் தொடங்கும்.",
        "கான்கிரீட் ஊற்றும் முன், அமைத்த சரிவில் முழு லோடு காரை ஓட்டி முன் பம்பர், நடு அடிப்பகுதி இடிக்கிறதா என்று சோதிக்கவும்."
      ],
      "inside-wide": [
        "L–C1, C1–C2-க்கு பின்னால் உள் ரன்-பேக் பட்டையை (~2.0–2.5 அடி அகலம்) சுத்தம் செய்யவும் — கேட் இங்கே நகரும், முழுக்க காலியாக இருக்க வேண்டும்.",
        "வெட்டும் முன் ரன்-பேக் பட்டையில் சோதனைக் குழி; கம்பி இல்லாத பிளாக் / மண் மட்டும்.",
        "பூசும் முன் உள் முகங்களில் பக்கச் சுவரின் 2 குரூவ்களை தண்ணீர் டியூப் லெவலால் குறிக்கவும்."
      ],
      "inside-bays": [
        "படத்தில் உள்ள நபரை சுமாரான ஒப்பீட்டுக்கு மட்டும் — உண்மை உயரங்களை கேட் ரெயில் டேட்டத்திலிருந்து டேப்பால் அளக்கவும்.",
        "தரை கிரானைட் வெட்டும் முன் V-ட்ராக் சாக் கோட்டை C2, C1, L உள் முகங்களிலிருந்து 4–5 இன்ச் இடைவெளியில் அடிக்கவும்.",
        "L, C1, L–C1, C1–C2 உள் முகங்களில் எதுவும் பொருத்தக் கூடாது — சுவர் விளக்கு, குழாய், மோட்டார், பலகை, பைப், ஹோஸ் ரீல் எதுவும் இல்லை."
      ]
    },
    steps: [
      "பக்கச் சுவர் கோப்பிங், 2 குரூவ்களை தண்ணீர் டியூப் லெவலால் L, C1, C2, R-ல் குறிக்கவும்; சம லெவல் கேட் ரெயில் டேட்டம், ~6.0 அடி கோப்பிங் கோட்டை ஒவ்வொரு தூணிலும் குறிக்கவும். உள் V-ட்ராக் கோட்டை C2, C1, L-லிருந்து 4–5 இன்ச் இடைவெளியில் சாக் அடிக்கவும்.",
      "இரு முன் பேக்களிலும் வலது ஸ்டப்பிலும் மேல் ஒரு வரிசை பிளாக் குறைக்கவும் (~8 இன்ச்). C2–R வாசல், உள் ரன்-பேக் பட்டையில் சோதனைக் குழி; கம்பி இல்லாத பிளாக் / மண் மட்டும் வெட்டவும். எல்லா கண்ட்யூட் பைப்களும் (விளக்கு, குழாய், R → C2 உதிரி) இப்போதே.",
      "2–3 இன்ச் சாய்வு கோப்பிங்கை ஒரே லெவல் தளத்தில் போடவும்; அடியில் பெயிண்ட் முகத்துக்கு விலகி டிரிப் குரூவ்.",
      "ஈரப் பூச்சில் மட்டும் பிளாஸ்டர் குரூவ் பீட் — RCC அல்லது பிளாக்கை ரம்பத்தால் வெட்டக் கூடாது. பூச்சு செட் ஆகும் முன் ஒவ்வொரு பீட்டையும் லெவல், ஸ்ட்ரெய்ட் எட்ஜால் சரிபார்க்கவும்.",
      "பூச்சை ஈரமாக வைத்து கியூரிங் செய்யவும் (பொதுவாக சுமார் 7 நாள் — பருவத்துக்கு ஏற்ப மேஸ்திரி முறைப்படி); பிறகுதான் பிரைமர் அல்லது கல் பொருத்தம்.",
      "பிறகு பிரைமர், 2 கோட் பெயிண்ட்; முதலில் பகல் வெளிச்சத்தில் ஷேட் கார்டை கட்டிய வீட்டோடு ஒப்பிடவும்.",
      "சாக் கோட்டில் கிரவுண்ட் பீம் மேல் தரையோடு சமமாக SS 304 V-ட்ராக் பதிக்கவும்; உள் C2 ஜாம்பில் மேல் கைடு ரோலர், எண்ட் ஸ்டாப், ஆன்டி-லிஃப்ட் பொருத்தவும்.",
      "கருப்பு சுற்று மூடு பட்டையுடன் கிரானைட் பதிக்கவும்; 4 அடி சம லெவல் லேண்டிங் (மேல் வடிகால் நோக்கி 1–1.5% சாய்வு), ஒரு மாட்யூலில் சமமான வாஷ் பேட். குழாய், 6 வெளி சுவர் விளக்குகள், டவுன்லைட்கள் (2-1-3-1 / 1-3-1-2, 3000K) பொருத்தவும்.",
      "மீண்டும் டேப் அளவு: கோப்பிங் எல்லா இடத்திலும் லெவல், கேட் 10–14 இன்ச் உயரம், முழு நகர்விலும் சாஃபிட்டுக்கு கீழ் 9 இன்ச், C2 / C1 / L-ல் டிராக் இடைவெளி, விக்கெட் மூடிய இன்டர்லாக் வேலை செய்கிறது, பாக்கெட்டில் எதுவும் இல்லை."
    ],
    concepts: {
      R04: {
        summary: "L–C1 சுவரில் ஒரே நிற ஆஷ்லர் V-குரூவ் (~900×300 மிமீ), C1–C2-ல் 65 மிமீ ஐவரி பார்டருக்குள் கிரேஜ் நிறத் தளம், தூண்களின் மேல் 3 காலர் குரூவ், கீழே 15 இன்ச் கருப்பு ஃபிளேம்டு கிரானைட் ஸ்கர்டிங். கேட் G-D: SS ஃபிரேம், சார்கோல் பட்டைகள், மேலே தேக்கு கிரவுன்.",
        redlines: [
          "ரெண்டரில் பெஞ்ச் L–C1 முழுவதும் ஓடுகிறது — உண்மையில் 75–80% நீளம் மட்டும், இரு முனையிலும் இடைவெளி விடவும்.",
          "ரெண்டரில் வாஷ் பேட் சிறிய மிதியடி போல் தெரிகிறது — ஒரு பேவிங் மாட்யூல் அளவில் தரையோடு சமமான 2×3 அடி கருப்பு ஃபிளேம்டு கிரானைட் பேட் + தெரியும் SS ஸ்லாட் வடிகால் அமைக்கவும்.",
          "Z2 / Z7 ரெண்டரில் SS அடி ரெயில், C2-ல் ஓவர்லாப் இல்லை — உண்மையான கேட்டில் முழு SS அடி ரெயில், முனை ஸ்டைல், C2 ஜாம்பின் பின்னால் ஓவர்லாப் வேண்டும்.",
          "Z6 ரெண்டரில் டிராக் C2 அடியை ஒட்டி உள்ளது — 4–5 இன்ச் இடைவெளி விடவும்."
        ],
        build: {
          grooves: "கயிறு கட்டி கிரிட் போட்டு PVC / அலுமினிய V-பீட் பொருத்தவும்: முதலில் கிடைமட்ட வரிசைகள் (300 மிமீ), பிறகு அரை-பாண்ட் செங்குத்து (900 மிமீ). C1–C2-ல் 65 மிமீ பார்டர் பட்டை வைத்து உள்ளே மென்மையாக பூசவும். தூண் காலர்: டேட்டத்திலிருந்து லெவல் எடுத்து மேலே 3 கிடைமட்ட பீட்.",
          base: "பூச்சு கியூர் ஆன பின் 15 இன்ச் கருப்பு ஃபிளேம்டு கிரானைட் ஸ்கர்டிங்கை சுவரோடு சமமாக கிளாம்ப் + அட்ஹெசிவ் கொண்டு பொருத்தி மேல் ஜாயிண்டை சீல் செய்யவும். தற்காலிக வலது சுவருக்கு சார்கோல் பெயிண்ட் மட்டும்.",
          gate: "G-D: தேக்கு கிரவுன் அளந்த 10–14 இன்ச் உயரத்தை சரியாக நிரப்ப வேண்டும். விக்கெட் மேல் ரெயில் தேக்குக்குக் கீழே வெட்டக் கூடாது; விக்கெட் வழியே கதவு உயர இடைவெளி இருக்க வேண்டும்."
        }
      },
      R01: {
        summary: "மிக அமைதியான வடிவம்: L–C1-ல் ஒரே ஒரு உயர்த்திய ஐவரி ஃபிரேம் (50–65 மிமீ, ≤15 மிமீ வெளியே), C1–C2-ல் 100–150 மிமீ இடைவெளியில் நேரான செங்குத்து ஃப்ளூட்ஸ், சார்கோல் அடிப்பகுதியுடன் சாதாரண தூண்கள். கேட் G-A: பிரஷ்டு SS + தேக்கு பலகைகள் + 2 SS கம்பிகள்.",
        redlines: [
          "ரெண்டரில் பெஞ்ச் L–C1-ல் 93–95% ஓடி பெட்டி போல் தெரிகிறது — 75–80% நீளம், உள்வாங்கிய பிளிந்த் தெரியும்படி கட்டவும்.",
          "ரெண்டரில் ஃப்ளூட்ஸ் 75–85 மிமீ இடைவெளி போல் தெரிகிறது — 100–150 மிமீ இடைவெளியில் கட்டவும்.",
          "சரிவு மேல் ஸ்லாட் வடிகால் கல்லை நடுவில் வெட்டுகிறது — இரு பக்கமும் நேரான கருப்பு மூடு பட்டை வைக்கவும்.",
          "Z6-ல் கேட் ~15 இன்ச் உயரமாகவும் டிராக் C2-ஐ ஒட்டியும் உள்ளது — 10–14 இன்ச், 4–5 இன்ச் இடைவெளி பின்பற்றவும்."
        ],
        build: {
          grooves: "L–C1-ல் 50–65 மிமீ ஃபிரேம் பட்டைகளை டேட்டத்திலிருந்து பொருத்தவும் (தூண், டாடோ, கோப்பிங் மூன்றிலிருந்தும் சம இடைவெளி). C1–C2-ல் பே நடுவிலிருந்து டேப்பால் ஃப்ளூட் மையங்களைக் குறித்து, இரு முனை ஃப்ளூட்களும் சமமாக வரும்படி 100–150 மிமீ இடைவெளியில் செங்குத்து U-பீட் பிளம்பில் பொருத்தவும்.",
          base: "சீரிஸ் A: லேண்டிங்கிலிருந்து 15–18 இன்ச் (இயல்பு 16 இன்ச்) லெவல் கோடு வரை மேட் சார்கோல் எலாஸ்டோமெரிக் பெயிண்ட் 2 கோட். தூண் அடிப்பகுதியும் அதே கோட்டில்.",
          gate: "G-A: இரண்டு SS கம்பிகள் கேட் உயரத்தின் 1/3, 2/3-ல் இருந்து விக்கெட் இணைப்பைத் தாண்டி நேராக ஓட வேண்டும்."
        }
      },
      R03: {
        summary: "அதிக மாறுபாடு: L–C1-ல் ~150 மிமீ இடைவெளியில் செங்குத்து U-குரூவ், C1–C2-ல் அதிகபட்சம் 3 பெரிய செவ்வகங்கள் (10 மிமீ V-குரூவ்), ஒவ்வொரு தூணிலும் 45 மிமீ சார்கோல் ரிவீல். கேட் G-B: மேட் கருப்பு ஃபிரேம் + தேக்கு பலகைகள்.",
        redlines: [
          "R03_Z6 சிவப்புக் குறிப்பு: தரை கிரானைட் வெட்டும் முன், SS 304 V-ட்ராக்கை C2, C1, L மூன்று தூண்களின் உள் முகத்திலிருந்தும் 4–5 இன்ச் இடைவெளியில் சாக் கோடு போட்டு வைக்கவும்; உள் 2 குரூவ்களையும் கட்டிய சுவரிலிருந்து தண்ணீர் டியூப் லெவலில் மாற்றவும்.",
          "ரெண்டரில் லேண்டிங் ~2 அடி தான் — குறைந்தது 4 அடி சம லெவல் லேண்டிங் கட்டவும்.",
          "Z3-ல் ஒரே படத்தில் 3 வெவ்வேறு டாடோ உயரம் — ஒரே லெவல் டாடோ கோடு மட்டும்."
        ],
        build: {
          grooves: "L–C1-ல் பே நடுவிலிருந்து வெளிநோக்கி ~150 மிமீ இடைவெளியில் செங்குத்து U-பீட். C1–C2-ல் (அதிகபட்சம் 3) செவ்வகங்களை முழு அளவில் சாக்கால் வரைந்து உரிமையாளர் ஒப்புதல் பெற்ற பின் V-பீட் பொருத்தவும். தூணில் 2/3 உயரம் வரை 45 மிமீ ரிவீல்.",
          base: "எல்லா முகத்திலும் ஒரே தொடர் டாடோ கோடு — பெஞ்சுக்குப் பின்னால் உயர்த்தக் கூடாது. ஒரு லெவல் கோடு அடித்து அதையே பின்பற்றவும்.",
          gate: "G-B: கோப்பிங்கை விட 10–14 இன்ச் உயரம் வேண்டும் (ரெண்டரில் ~9 இன்ச் தான்). தேக்கு பலகைகள் மேல் பகுதி வரை தொடரட்டும்."
        }
      },
      R02: {
        summary: "கட்டிய பக்கச் சுவரின் 2 கிடைமட்ட குரூவ்களை L–C1 முழுவதும் தொடர்கிறது; C1–C2-ல் 6 இன்ச் ஐவரி மார்ஜினுடன் 12–15 மிமீ உள்வாங்கிய கிரேஜ் பேனல்; கேட்டின் SS நடு ரெயில் கோப்பிங் லெவலில். குழாய் C1 முனையில் (இடது பக்கம்).",
        redlines: [
          "ரெண்டரில் டாடோ ~21–22 இன்ச் — 15–18 இன்ச் (இயல்பு 16) மட்டும் கட்டவும்.",
          "Z2 / Z6-ல் உள் C2 ஜாம்பில் மேல் கைடு ரோலரும் L-ல் எண்ட் ஸ்டாப்பும் வரையப்படவில்லை — இரண்டும் கட்டாயம்.",
          "NB2 தொங்கு பலகை: முதலில் சாஃபிட் அடிப்பகுதியை டேப்பால் அளக்கவும்; 7 அடி இடைவெளிக்கும் சாஃபிட்டுக்கும் இடையே இடம் குறைவு."
        ],
        build: {
          grooves: "பக்கச் சுவரின் 2 குரூவ் லெவல்களை தண்ணீர் டியூப் லெவலால் L, C1, இரு பேக்களிலும் குறித்து, அதே குறியில் கிடைமட்ட U-பீட் பொருத்தவும் — மூலையைச் சுற்றி ஒரே கோடாகத் தெரிய வேண்டும். C1–C2: 6 இன்ச் மார்ஜின் பட்டை வைத்து 12–15 மிமீ உள்வாங்கல்.",
          base: "15 இன்ச் கருப்பு ஃபிளேம்டு கிரானைட் ஸ்கர்டிங் சமமாக, மேல் ஜாயிண்ட் சீல். புள்ளிகள் நுணுக்கமாக இருக்கட்டும் — சுழல் வடிவ கல் வேண்டாம்.",
          gate: "G-F: கேட்டுக்கு உண்மையான SS முனை ஸ்டைல் வேண்டும், C2-க்கு பின்னால் ஓவர்லாப் ஆக வேண்டும். நடு ரெயிலை அளந்த கோப்பிங் உயரத்தில் கேட், விக்கெட் இரண்டிலும் சீராக வைக்கவும்."
        }
      },
      R05: {
        summary: "வெளியே L–C1 மேல் ~60% பகுதியில் ~100 மிமீ இடைவெளியில் கிடைமட்ட V-குரூவ், C2 அருகே ஒரு ~300 மிமீ சார்கோல் உள்வாங்கிய பட்டை. கேட் G-C: பிரஷ்டு SS ஃபிரேமில் நேரான செங்குத்து தேக்கு பட்டைகள். உள் முற்றம் 1-3-1-2 டவுன்லைட்டால் மட்டும் — உள் சுவர் விளக்கு இல்லை.",
        redlines: [
          "ரெண்டரில் பட்டைகள் வளைந்தும் மாறியும் உள்ளன — ஃபேப்ரிகேட்டர் படத்தைப் பார்த்து அல்ல, அளந்த ஷாப் டிராயிங்கைப் பார்த்துச் செய்ய வேண்டும்.",
          "ரெண்டரில் கேட் ஜாம்புக்குள் உட்கார்ந்தது போல் தெரிகிறது — உண்மையில் C2-க்கு பின்னால் ஓவர்லாப், உள் C2 ஜாம்பில் மேல் கைடு ரோலர்."
        ],
        build: {
          grooves: "L–C1-ல் கோப்பிங்கிலிருந்து கீழ்நோக்கி ~100 மிமீ இடைவெளியில் மேல் ~60% பகுதிக்கு கிடைமட்ட V-பீட், எல்லாம் டேட்டத்திலிருந்து லெவல். C2 அருகே 2 செங்குத்து பட்டைகள் வைத்து 300 மிமீ சார்கோல் பட்டைக்கு உள்வாங்கல்.",
          base: "வெளியே சீரிஸ் A டாடோ. உள்ளே 16 இன்ச் டாடோ அல்லது தரை கிரானைட் மிச்சத்திலிருந்து 5 இன்ச் ஸ்கர்டிங் (உரிமையாளர் முடிவு).",
          gate: "G-C: பட்டைகள் நேராக, ~100 மிமீ அகலம், 10–12 மிமீ இடைவெளி சீராக இருக்க வேண்டும் — ஜிக் வைத்து வெல்டிங் செய்யவும்."
        }
      }
    },
    trades: {
      gate: {
        key: [
          "ஒரே நீண்ட நகரும் கேட் (~15 அடி திறப்பு × ~7.0–7.1 அடி உயரம்), கோப்பிங்கை விட 10–14 இன்ச் உயரம்; கேட் மேல் பகுதி சாஃபிட் / லைட் டிரிம்மிலிருந்து குறைந்தது 9 இன்ச் கீழே.",
          "வலது முனையில் ~3 அடி விக்கெட்: நகரும் வலது ஸ்டைலில் 3 கனமான கீல்கள், மேல்-கீழ் ரெயில் உடையக் கூடாது, 48 இன்ச் கைப்பிடி, உள்ளிருந்து திறக்கும் வசதி. தரையில் போஸ்ட் கூடாது.",
          "தரையோடு சமமாக SS 304 V-ட்ராக், கிரவுண்ட் பீம் மேல், 3 தூண்களில் இருந்தும் 4–5 இன்ச் இடைவெளி. மேல் கைடு ரோலர் உள் C2 ஜாம்பில்.",
          "மோட்டார் உள் C2 ஜாம்பில்; பேவிங்குக்கு முன் R → C2 உதிரி கண்ட்யூட் புதைக்கவும்.",
          "பாதுகாப்பு: எண்ட் ஸ்டாப், ஆன்டி-லிஃப்ட், கை நசுங்காத கார்டு, மேனுவல் ரிலீஸ், விக்கெட் மூடியிருந்தால் மட்டும் மோட்டார் ஓடும் இன்டர்லாக், ஃபோட்டோசெல்."
        ],
        checks: [
          "ஷாப் டிராயிங்கில் உள் C2 மோட்டாருடன் முழு நகர்விலும் ராக் இணைந்திருக்க வேண்டும்.",
          "கேட் உயரம் முடிவு செய்யும் முன் சாஃபிட்டை மிகத் தாழ்ந்த இடத்திலும் ஒவ்வொரு லைட் டிரிம்மிலும் அளக்கவும்.",
          "சோதனைப் பொருத்தம்: விக்கெட் முழுதாகத் திறக்க வேண்டும் — டிராக் பாக்கெட், வாஷ் / பைக் பாதைக்கு வெளியே."
        ]
      },
      paving: {
        key: [
          "2×3 அடி (609.6 × 914.4 மிமீ) உப்பு-மிளகு சாம்பல் ஃபிளேம்டு கிரானைட், கருப்பு பார்டர்; வெளியே P01 கிளாசிக் பிரிக் முதல் தேர்வு, P04 கிரிட் குறைந்த வேஸ்ட்.",
          "ஈரத் தரையில் வழுக்காத ஃபிளேம்டு கிரானைட்: வெளியே 30–40 மிமீ ஃபிளேம்டு / ஷாட்-பிளாஸ்ட், உள்ளே 20–30 மிமீ ஹோன்டு / லெதர்டு. பளபளப்பு, சுழல் வடிவம் வேண்டாம்.",
          "விக்கெட்டுக்கு நேராக ~3 அடி (914 மிமீ) தனி நடைபாதைப் பட்டை — புஷ்-ஹேமர்டு, குறுக்கு குரூவ்.",
          "2 SS 304 ஸ்லாட் வடிகால்: ரோடு ஓரத்தில் ஒன்று, சரிவு-லேண்டிங் சந்திப்பில் முழு அகலத்தில் ஒன்று; சில்ட் பாஸ்கெட்டுடன்.",
          "குறைந்தது 4 அடி சம லெவல் லேண்டிங் (மேல் வடிகால் நோக்கி 1–1.5% சாய்வு); கேட் ரெயில் சம லெவல்; ஒவ்வொரு சுவர் / தூண் அடியிலும் கருப்பு மூடு பட்டை."
        ],
        checks: [
          "நிறுத்தம்: ரோடு கிரவுன், சக்கரக் கோடுகள், நடைபாதை, வடிகால் வெளியேற்ற லெவல் அளவெடுக்கவும்.",
          "நிறுத்தம்: PCC ஊற்றும் முன் அமைத்த சரிவில் முழு லோடு காரை ஓட்டிப் பார்க்கவும் (முன் பம்பர் & மேல் விளிம்பு).",
          "கிரிட் வரிசைகளை மேல் வடிகாலைத் தாண்டி கயிறு கட்டி நேராக — ஜாயிண்ட் விலகக் கூடாது."
        ]
      },
      canopy: {
        key: [
          "ஃபேசியா 3 பகுதி: ஐவரி பட்டைகள், நடுவில் குரூவ் உள்ள மேட் சார்கோல், அடியில் டிரிப்.",
          "சாஃபிட்: சாதாரண பூச்சு + ரோலர் பெயிண்ட் (வால்நட் / ஐவரி / சார்கோல்). மரப் பட்டைகள் கூடாது.",
          "டவுன்லைட்: வெளியே 2-1-3-1 (7), உள்ளே 1-3-1-2 (7), 3000K வெதுவெதுப்பான ஒளி. உள்ளே இவை மட்டுமே விளக்கு.",
          "சுவர் விளக்கு வெளியே 6 மட்டும் (L, C1, C2, R, வலது ஸ்டப், தற்காலிக வலது சுவர்); உள்ளே 0.",
          "பூசும் முன் எல்லா கண்ட்யூட்களும்; கேட்டுக்கு R → C2 உதிரி கண்ட்யூட். குரூவில் LED, பின்னொளி பேனல் கூடாது."
        ],
        checks: [
          "சாஃபிட் அடிப்பகுதியை மிகத் தாழ்ந்த இடத்திலும் ஒவ்வொரு லைட் டிரிம்மிலும் அளக்கவும் — கேட்டுக்கு மேல் 9 இன்ச் இடைவெளி வேண்டும்.",
          "தேர்ந்த நிறத்தில் 1 சதுர மீட்டர் சாஃபிட் மாதிரி பெயிண்ட் செய்து, மாலையில் டவுன்லைட் போட்டுப் பார்க்கவும்."
        ]
      },
      tap: {
        key: [
          "ஒரே ஒரு பூட்டக்கூடிய ½\" SS 304 / மேட் கருப்பு சுவர் குழாய், மறைந்த சப்ளை, ஐசோலேஷன் வால்வ் பெட்டி, பேக்ஃப்ளோ தடுப்பு.",
          "உயரம்: வலது ஸ்டப்பில் ஸ்பவுட் ~22–26 இன்ச்; இடது C1 முனை ~18–22 இன்ச் (உட்கார்ந்து கால் கழுவ).",
          "ஒரு பேவிங் மாட்யூலுக்கு பதிலாக சமமான 2×3 அடி கருப்பு ஃபிளேம்டு கிரானைட் வாஷ் பேட், 1:50 சாய்வு, 450–600 மிமீ SS 304 ஸ்லாட் வடிகால். கோவில், தொட்டி, பேசின், அலமாரி எதுவும் வேண்டாம்.",
          "பெஞ்ச்: இருக்கை 17–18 இன்ச் உயரம், 16–18 இன்ச் ஆழம், L–C1-ல் 75–80% (இடது குழாய் என்றால் 60–65%).",
          "தோட்டம்: L–C1 இடது ஓரத்தில் மட்டும்; 12–16 இன்ச் கர்ப், வேர் தடுப்பு, ஒரு சிறிய வெள்ளை ஃபிராஞ்சிபானி, ஒரு அப்லைட். பேவிங் பகுதியில் புல் வேண்டாம்."
        ],
        checks: [
          "துளையிடும் முன் குழாய் கீழ் வாளி / கோலப் பானை, நின்று கால் கழுவுதல், நிறுத்திய ஸ்கூட்டர் கண்ணாடி வைத்து மாதிரி சோதனை.",
          "பேட் முழுக்க சம லெவல் லேண்டிங்கில் — சரிவிலோ மேல் வடிகால் மேலோ அல்ல."
        ]
      },
      boards: {
        key: [
          "குடும்பப் பெயர் எங்கே என்று முதலில் முடிவு செய்யவும்: வலது ஸ்டப் பிளேக் (~5 அடி), NB2 தொங்கு பலகை (அடி விளிம்பு ≥7 அடி), NB3 உள்வாங்கிய தளம், NB4 பில்லர் R டேப்லெட், NB5 தாழ்ந்த தூண் (~2.5–3.0 அடி).",
          "வெளி அடிப்பகுதி: சீரிஸ் A 16 இன்ச் சார்கோல் பெயிண்ட் டாடோ அல்லது சீரிஸ் B 15 இன்ச் கருப்பு ஃபிளேம்டு கிரானைட். தற்காலிக வலது சுவர் எப்போதும் சார்கோல் பெயிண்ட்.",
          "உள் அடிப்பகுதி: 16 இன்ச் சார்கோல் டாடோ (சிவப்பு மண் தெறிப்பை மறைக்கும்) அல்லது தரை கிரானைட் மிச்சத் துண்டுகளிலிருந்து ~5 இன்ச் ஸ்கர்டிங் (கூடுதல் கல் வாங்கத் தேவையில்லை)."
        ],
        checks: [
          "பலகையைத் தேர்ந்தெடுக்கும் முன் பில்லர் R, வலது ஸ்டப் உண்மை அகலங்களை டேப்பால் அளக்கவும்.",
          "NB2 என்றால்: சாஃபிட் அடிப்பகுதியை அளக்கவும் — பலகையின் அடி ≥7 அடி இடைவெளி."
        ]
      }
    },
    holdPoints: [
      "பக்கச் சுவர் கோப்பிங், 2 குரூவ்களை தண்ணீர் டியூப் லெவலால் L, C1, C2, R-ல் குறிக்கவும்; கேட் ரெயில் டேட்டம் குறிக்கவும்.",
      "சாஃபிட் அடிப்பகுதியை மிகத் தாழ்ந்த இடத்திலும் ஒவ்வொரு லைட் டிரிம்மிலும் டேப்பால் அளக்கவும்; கேட் மேல் ≤ சாஃபிட் − 9 இன்ச் என உறுதி செய்யவும்.",
      "எந்த வெட்டுக்கும் முன் C2–R வாசல், உள் ரன்-பேக் பட்டையில் சோதனைக் குழி / ஸ்கேன்.",
      "ரோடு கிரவுன், சக்கரக் கோடுகள், நடைபாதை, வடிகால் வெளியேற்ற லெவல் அளவெடுப்பு.",
      "PCC ஊற்றும் முன் அமைத்த சரிவில் முழு லோடு கார் சோதனை (முன் பம்பர் & நடு அடி).",
      "V-ட்ராக் சாக் கோடு உள் C2, C1, L முகங்களிலிருந்து 4–5 இன்ச் இடைவெளியில்.",
      "உண்மையான சாம்பல், கருப்பு கிரானைட் மாதிரிகளை ஈரமாக்கி வழுக்கல் சோதனை; கேலிப்ரேட்டட் கல்லா வெட்டாத கல்லா என்று முடிவு.",
      "வாளி / கோலப் பானை, கால் கழுவும் நிலை, ஸ்கூட்டர் திருப்பம் வைத்து குழாய் உயரத்தை மாதிரி சோதனை.",
      "பெயர் பலகைக்கு பில்லர் R, வலது ஸ்டப் அகலங்களை டேப்பால் அளக்கவும் (NB2 என்றால் சாஃபிட் உயரமும்).",
      "கேட் ஷாப் டிராயிங்: 3 கீல், உடையாத ரெயில்கள், எண்ட் ஸ்டாப், ஆன்டி-லிஃப்ட், இன்டர்லாக், C2-ல் மோட்டார், R → C2 உதிரி கண்ட்யூட்.",
      "பூசும் முன் எல்லா சுவர் விளக்கு, டவுன்லைட், குழாய் கண்ட்யூட்களும் வைக்கப்பட்டன.",
      "பெயிண்ட் ஷேட் கார்டுகளை பகல் வெளிச்சத்தில் கட்டிய வீட்டோடு ஒப்பிட்டுச் சரிபார்த்தல்."
    ],
    decisions: { concept: "டிசைன்", extBase: "வெளி அடிப்பகுதி", inBase: "உள் அடிப்பகுதி", soffit: "சாஃபிட் பெயிண்ட்", gate: "கேட் ஃபினிஷ்", paving: "தரைக் கல் வடிவம் (வெளியே)", bench: "பெஞ்ச்", board: "பெயர் பலகை" },
    estimate: "மதிப்பீடு மட்டுமே — கல் ஆர்டர் செய்யும் முன், வெட்டும் / ஃபேப்ரிகேட் செய்யும் முன் சைட்டில் டேப், தண்ணீர் டியூப் லெவலால் சரிபார்க்கவும்."
  }
};
