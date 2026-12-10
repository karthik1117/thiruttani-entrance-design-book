# V9_REAL_MODERN — Strict 0–100 Real-House Owner & Civil Engineering Rubric (Rev 3 — Council-Calibrated Final)

**Version:** V9.3 (Unanimous Council A + B Empirical Calibration — 7 Dec 2026)  
**Replaces:** `TASTE_RUBRIC_V8.md` (retired after V8 rubber-stamping failure)  
**Applies to:** Every single render in `V7_MASTER/V9_REAL_MODERN/`  

---

## 1. Zero-Loophole Dual-Model Governance (No Self-Approval, No Quotas)

1. **Strict Role Separation:**
   - **Image Generator:** `codex` / `gpt-6.2-sol` (never reviews or approves its own renders).
   - **Independent Blind Reviewer #1:** **Claude Opus 5.5** (`claude-opus-5-5`).
   - **Independent Blind Reviewer #2:** **Gemini 4 Neon** (`gemini-4-neon`).
2. **NO Render Enters `approved/` Without BOTH Independent Reviews:**
   - Every candidate render slated for `approved/` MUST be blindly reviewed by **BOTH Claude Opus 5.5 AND Gemini 4 Neon**.
   - **Published Score = strictly the LOWER of the two independent scores** (never average up, never pick the higher score!).
   - A single-model review may issue **`REVISE`** or **`REJECT`** early (saving time on clear fails), but can **NEVER** issue **`APPROVE`**.
3. **Definition of "Blind":** Each reviewer receives ONLY the render PNG, the locked spec (`V9_CONSENSUS_BLUEPRINT.md`), this rubric, and the site clean base / host reference. Neither reviewer EVER sees generator commentary, attempt history, or the other reviewer's score/notes.
4. **3 Mandatory Concrete Flaws — Each Must Deduct `≥ 1` Point + Engine-Artifact Cap:**
   - Before computing any score, each reviewer MUST list at least **3 specific, visible physical flaws or trade compromises** observed directly in the PNG, name the **single worst flaw**, and **deduct at least 1 point in a named scoring category for EACH listed flaw** (preventing trivial-flaw rubber-stamping!).
   - **Empirical `gpt-image-1` Engine-Artifact Cap (`-4 pts` max combined):** Because `gemini-3.1-flash-image` is unavailable (`HTTP 503`), `gpt-image-1` is the sole live image engine. Unavoidable engine-level artifacts (fine micro-grain equal to or cleaner than `A04_V_IN.png`, slightly flat synthetic daylight, slightly thin black strips in wide perspective) MUST be listed separately and capped at **`-4 pts` combined** across Categories 1 & 4. **Real architectural/buildability flaws** (gate-in-jamb vs. overlap, wrong dado/handle proportion, broken drains, raised pads, wrong grooves, wrong lighting) receive **full uncapped deductions**.
5. **Real-World Precedent Requirement & Showroom Hard Cap (`≤ 78`):** Every approved render (both Gold and Real-House Buildable tiers) MUST explicitly cite a plausible real-world built South Indian residential street precedent type. Any render reading like a 3D showroom, resort portal, or AI concept-art showcase is **capped at `≤ 78 / 100`** (disqualified from approval!).
6. **Zero Acceptance Quota & Unanimous Two-Tier Real-House Approval Band (Zero Score Inflation):**
   - **`APPROVE — GOLD TIER`:** ALL applicable Automatic-Zero Gates (`AZ-1`..`AZ-9`) **PASS**, ALL applicable view-specific pass criteria in §5 **PASS** (for `Z1`–`Z8`), built real-world precedent cited, AND **LOWER Published Score `≥ 88 / 100`** across BOTH blind reviews.
   - **`APPROVE — REAL-HOUSE BUILDABLE`:** ALL applicable Automatic-Zero Gates (`AZ-1`..`AZ-9`) **PASS**, ALL applicable §5 pass criteria **PASS**, built real-world precedent cited, AND **LOWER Published Score `82 – 87 / 100` AND HIGHER Score `≥ 85 / 100`** across BOTH blind reviews (honest lower score published verbatim — ZERO score inflation; log any `> 6 pt` inter-reviewer drift).
   - **`REVISE`:** Any AZ Gate fails, any §5 criterion fails, LOWER score `< 82 / 100`, OR HIGHER score `< 85 / 100`. Up to **3 attempts max** (`a1`, `a2`, `a3`).
   - **ARCHIVE HONESTLY:** Any render still failing at attempt 3 goes straight to `not_passed/` with its honest lower score & failure reason. **Never hide a fail; never inflate a score to meet a count.**

---

## 2. Full-Scale Calibration Anchors (Reviewers MUST Calibrate Before Scoring)

| Calibration Band | Reference Image | V9 Score | Why |
|---|---|---:|---|
| **Auto-Zero (Gimmick Reject)** | `V8_AMBITIOUS/approved/A03_V1.png`, `A05_V1.png`, `A06_V1.png`, `A04_V2.png`, `A04_V_IN.png` | **0 / 100** | All fail `AZ-1` (3D brick cubes / 60-cell jaali / shark-fin pleats / diamond waffle & frieze), plus `AZ-2`/`AZ-3` (wall-copied gates, tap shrines, kudam props). |
| **Mid-Scale REVISE (`74–79`)** | *Hypothetical clean render that passes all 9 AZ gates, BUT exhibits 4–5 real buildability/craft flaws:* e.g., slightly wavy/soft plaster grooves (`15/20`), weak wicket hardware/hinge visibility or jamb-vs-overlap conflict (`11/15`), irregular `2×3` slab edge closure or soft walking-strip contrast (`11/15`), synthetic lighting (`14/20`), cramped tap/bench (`7/10`), and plain palette/restraint (`18/20`). | **76 / 100 (`REVISE`)** | **Zero gimmicks, yet NOT buildable-ready (`< 82`)!** Demonstrates that passing all 9 AZ gates does NOT guarantee approval — genuine mason clarity and proportion must earn `≥ 82` (Real-House Buildable) or `≥ 88` (Gold Tier). |
| **Owner-Liked Real-House Benchmark (`88–93`)** | `V9_REAL_MODERN/refs/liked_M01_top_border.png` *(strictly `0` today solely for `NB1` fascia text)* | **90–93 / 100 (`Gold Tier`)** *(hypothetical without NB1 + with owner `2×3` paving)* | Calm real Chennai/Bangalore street believability, zero gimmicks, dignified proportion, restrained lighting. Still loses 7–10 pts for slight frame moulding, generic pad, and soft mortar detail. |

---

## 3. Nine Automatic-Zero Gates (`AZ-1` – `AZ-9`)

**If ANY applicable gate fails, TOTAL SCORE = `0 / 100` (INSTANT REJECT).**  
For tight `Z1–Z8` close-up crops, tight `V7R`, and tight `CMP_*` views, gates referring strictly to elements outside the crop are marked **`N/A (out of crop — verified in parent V1/V5/V_IN)`**, while **ANY visible error inside the crop triggers an instant `0`**!

| Gate | Name | Instant Automatic-Zero Trigger |
|---|---|---|
| **`AZ-1`** | **Zero Wall Gimmicks** | Any 3D protruding brick/block relief (`> 20 mm` proud except coping/drip), blind jaali/checkerboard, diamond waffle, zig-zag/chevron, sawtooth shark-fin pleats, curved/rounded C-frames or arches; `> 1` groove/relief move per outside left bay *(two-tone paint & splash base do NOT count)*; OR decorative grooves on right stub (both outside AND inside faces MUST stay plain warm ivory!) or temporary right wall *(explicit permissions: 2 continuous inside datum grooves on `L–C1` & `C1–C2` ONLY; single functional shallow rectangular `NB3` plaque recess on outside right stub ONLY on `R05` and any `*_V_NB3` view)*. |
| **`AZ-2`** | **Zero Wall Motifs on Gate & Mechanical Truth** | Gate echoes/copies any wall groove, curve, hook, basket weave, brick grid, chevron, or inset wall frame; OR gate does not match its assigned type (`G-A`..`G-F`); OR fixed vertical dividing floor post; OR broken/cut continuous bottom structural rail under wicket; OR wicket missing/wrong side (must be right end outside, left end inside); OR `Z5` missing 3 hinges on moving right stile / open-wicket mechanics. |
| **`AZ-3`** | **Zero Tap Shrines or Props** | Any carved granite tap shrine, arch, niche canopy, stone trough, raised basin, pedestal, shelf, foot cube, dual spouts, or staged props (brass kudams, diyas, urns, loose potted palms); OR wash pad raised above floor / larger than one `2×3 ft` paving module / misaligned off level landing onto ramp; OR tap height visibly outside **`18–26 in`** (`22–26 in` right / `18–22 in` left). |
| **`AZ-4`** | **Exact `2×3 ft` Granite & Pattern Truth** | Paving does not match assigned pattern (`P01`–`P06`) or exact `3:2` nominal pitch (`609.6 × 914.4 mm`, yielding `~531.6×836.4 mm` calibrated faces + `~70 mm` matte black strips); missing black border strips / perimeter band; wrong colour (must be light speckled grey); **obvious baroque/paisley/leaf-print swirl loops visible at normal viewing distance** *(empirical engine calibration: `gemini-3.1-flash-image` is 503 unavailable, so `gpt-image-1` is the sole live engine; fine mineral micro-grain at 1:1 pixel zoom comparable to or cleaner than owner-praised `A04_V_IN.png` passes `AZ-4` and is penalized `-1` to `-3 pts` in Cat 1/Cat 4 rather than auto-zeroed, whereas loud multi-hop paisley loops still trigger `AZ-4` FAIL)*; mirror-wet CGI gloss on outside slope; ANY grass in drive/parking; `P02`/`P05` outside missing straight closure margins at drains/strip; `P03` Basket Weave violating `6×6` alternating 6-tile modules. |
| **`AZ-5`** | **Built Structure, Height Benchmark & Light-Count Lock** | Altered pillar count/positions (`L, C1, C2, R`, ignoring tiny `< 5%` engine edge drift), altered canopy slab silhouette, missing/altered Ganesha tower or right wall angle/square vent (when present in base); wrong fixed downlight count (MUST be **`2-1-3-1` outside** / **`1-3-1-2` inside**); front walls not trimmed 1 course to ONE level coping (`~6.0 ft` benchmark); **gate proud reveal visibly `< 8 in` OR `> 18 in` above coping, OR clear soffit headroom `< 8 in`** *(target is `10–14 in` proud & `≥ 9 in` headroom; deduct `-2` to `-3 pts` in Cat 3 when apparent proud is `8–9.9 in` or `15.1–18 in` or headroom is `8–8.9 in`; request a clearer view only if perspective prevents calling)*; `V5` piers visibly misaligned beneath canopy columns. |
| **`AZ-6`** | **Owner Hard Bans & Text Integrity** | ANY `NB1` fascia name board; terracotta/orange (`M03`) colour; timber slats on ceiling soffit (must be flat plain plaster paint); decorative work on temporary right warehouse wall (must stay plain ivory + charcoal painted base + 1 black sconce); amphitheatre steps or tiered planters; LED inside wall grooves or backlit wall panels; garbled/misspelled/invented readable text or dimension numbers inside renders; **ANY text on plaques in Block B or Block C (must stay cleanly blank!)**. |
| **`AZ-7`** | **Outside Slope, Drains & Path Truth** | In `V5` / `PO01–PO06`: forecourt rendered flat instead of true road-to-landing ramp rise; raised kerb/step lip at road edge; missing flush road-edge OR full-width grade-break `SS 304` slot drain; missing dedicated `~3 ft` (`~914 mm`) straight coarser bush-hammered walking strip to wicket; missing full-width `≥ 4 ft` level landing; `V6` seatless still showing bench/supports. |
| **`AZ-8`** | **Inside Courtyard, Pocket & Track Truth** | In ANY view showing the inside courtyard (`V_IN`, `PI01–PI06`, `Z6`, `CMP_IN_BASE_ALT`, or open-wicket `Z5`): missing continuous flush recessed `SS 304` floor V-track behind `C2–C1–L` (where in frame); broken/missing 2-groove continuation from built right-return side wall around `L` (where in frame); **ANY fixture (sconce, tap, motor, plaque, pipe) mounted on inside faces of `L`, `C1`, `L–C1`, `C1–C2`** OR **ANY wall sconce mounted on ANY inside courtyard face** (sconces are strictly outside-only in EVERY view) OR anything projecting into `~3–4 in` travel clearance; wrong inside base (must match concept's designated smooth matte-charcoal elastomeric painted dado OR explicit `5 in` flush grey granite offcut skirting on `R06`, any `W1`/`W2` suite that uses it, and `*_CMP_IN_BASE_ALT` views); invented steps/shelves. |
| **`AZ-9`** | **Host-Identity Lock (Blocks B & D Only)** | In ANY Block B (`PO01–PO06`, `PI01–PI06`) or Block D (`V6`, `V_NB*`, `CMP_*`, `V7R`) view: walls, groove geometry, gate type, fascia/soffit, sconces, bench, garden, tap, or plaque **position/form** drift from the locked host concept on anything OTHER than the single intended A/B test variable! *(Explicit exemptions: Block B plaques stay cleanly blank in the host's exact position/form; `W1_CMP_TAP_ALT` couples tap side with bench length `75–80% ↔ 60–65%` and `L → garden \| bench \| tap` order as one change.)* |

---

## 4. 100-Point Real-House Scoring Breakdown & Close-Up Normalization

**Score ONLY if all applicable AZ Gates PASS.**  
- **Full-Frame Views (`V1`, `V2`, `V5`, `V_IN`, `PO*`, `PI*`, `V6`, `V_NB*`):** All 7 categories apply (`Max = 100`).
- **Tight Close-Up & Cropped A/B Views (`Z1`–`Z8`, tight `V7R`, tight `CMP_*`):** Mark strictly out-of-frame categories **`N/A (out of crop)`** and normalize proportionally:  
  `Normalized Score = round((Earned Applicable Points / Max Applicable Points) × 100)`.  
  *(Minimum `≥ 50` applicable raw points must be in-frame; mandatory 3 flaws must still deduct `≥ 1` raw point each in applicable in-frame categories; AND every view-specific criterion in §5 MUST PASS for `Z1`–`Z8` approval!)*

| # | Criterion | Max | 95–100% Benchmark |
|---|---|---:|---|
| **1** | **Real-House Photorealism & Believability** | **20** | Indistinguishable from a crisp phone/DSLR photo of a finished contemporary Thiruttani/Chennai/Bangalore villa. Zero AI-slop tells (no swirl grain, no plastic shine, no showroom glow-spam). |
| **2** | **Mason-Buildable Wall & Plaster Crispness** | **20** | Dead-straight `10–20 mm` flush grooves / `≤ 15–20 mm` flat borders; crisp coping drip; adjacent bays unmistakably distinct yet calm; a TN mason can mark & form directly from the image. |
| **3** | **Clean Independent Gate & Mechanics Realism** | **15** | Authentic `SS 304` / matte-black fabrication faithful to `G-A`..`G-F`; crisp slat pitch; clear proud-top intention; believable `~3 ft` wicket seam, 3 hinges on moving right stile, unbroken top/bottom rails, `48 in` pull, lock, track. |
| **4** | **`2×3 ft` Granite Pattern, Slope & Drainage Accuracy** | **15** | Exact `3:2` calibrated salt-and-pepper grey granite & crisp matte black strips strictly matching assigned pattern (`P01`–`P06`); believable slope, dual flush drains, distinct `~914 mm` coarse walking strip, clean edge closures. |
| **5** | **Practical Bench, Compact Garden & Unobtrusive Tap** | **10** | Real `18 in` bench with believable support shadow/leg space (or cleanly absent in `V6`); compact 1-frangipani left garden; honest single wall bib tap (`22–26 in` right / `18–22 in` left) over flush module-aligned `2×3` dark pad + slot drain with clear standing/seated/scooter space. |
| **6** | **House-Matched Palette, Lighting & Sconce Discipline** | **10** | Exact warm ivory / greige-taupe / matte charcoal / warm teak / brushed SS harmony matching `04_style_house_elevation_built.png`; disciplined warm `2700–3000 K` outside sconces, calm dusk balance. |
| **7** | **Restraint, Proportions & Owner Pride** | **10** | *"Would a discerning South Indian family proudly build this exact entrance and show relatives?"* Nothing missing, nothing extra to remove, graceful 10-year aging in dust & monsoon. |
| **TOTAL** | **Real-House Acceptance Score** | **100** | **GOLD TIER: `≥ 88` · REAL-HOUSE BUILDABLE: Lower `82–87` & Higher `≥ 85` (ALL AZ + §5 PASS)** |

---

## 5. Explicit Pass Criteria for Close-Up Views (`Z1` – `Z8`)

| View | Must Clearly Show & Prove Inside the Crop (In Addition to AZ Gates) |
|---|---|
| **`Z1` L–C1 Wall & Coping** | Straight/slight oblique daylight showing crisp flush groove depth (`8–12 mm`) or flat `≤ 15 mm` border return, clean pillar junction, weathered coping fall & drip edge, and exterior Series A/B base. |
| **`Z2` C1–C2 & Apron Edge** | Distinct second bay groove/panel layout, Series A/B exterior base, kerb-free open visitor apron, wide `≥ 150 mm` granite closures at walking strip/crest drain, and zero wall pattern carried onto adjacent gate. |
| **`Z3` Bench & Garden Kerb** | Low head-on/oblique showing `18 in` seat height, `16–18 in` depth, eased front nose, recessed plinth/bracket support shadow & leg clearance, clean low `12–16 in` kerb with soil boundary, 1 white frangipani + low shrubs, zero grass in paving. |
| **`Z4` Tap, Pad & Clear Space** | Single lockable wall bib tap (`22–26 in` right / `18–22 in` left), clear bucket/pot fit, ONE flush module-aligned `2×3 ft` dark flamed granite pad + flush SS slot drain, clear standing/seated footprint without colliding with walking strip, wicket swing, or right bike bay. |
| **`Z5` Open Wicket Mechanics** | Main leaf docked closed at `R`, `~3 ft` wicket open showing all **3 heavy hinges on the moving right stile**, unbroken continuous top & bottom rails with eased step-over sill, `48 in` pull, mortise latch/lock, fixed `R` receiver, clear inside swing zone, and flush SS floor V-track. |
| **`Z6` Inside Run-Back & Track** | Oblique down inside `C2–C1–L` showing **both continuous horizontal groove returns** meeting the built return wall around `L`, exact inside base (smooth charcoal painted dado OR `5 in` flush grey offcut skirting), flush recessed `SS 304` floor V-track, and a **100% empty `~3–4 in` gate travel envelope** with zero inside wall fixtures. |
| **`Z7` Fascia, Soffit & Headroom** | Upward angle showing 3-zone grooved fascia + underside drip, flat plain-plastered rolled-paint soffit (zero wood strips), nearest cast-in downlights, gate proud-top within **`8–18 in`** (`10–14 in` target) above coping with crisp **`≥ 8 in`** (`≥ 9 in` target) clear air gap under canopy slab. |
| **`Z8` Full-Leaf Gate Elevation** | Clean unobstructed straight-on elevation of the full `~15 ft` sliding gate (wicket closed) for the local SS fabricator: exact `G-A`..`G-F` geometry, slat pitch, slim wicket seam, 3 hinges on moving right stile, unbroken top/bottom rails, `48 in` pull, lock, and level floor track. |

---

## 6. Mandatory Output Structure for Every Blind Review (`reviews/<VIEW_ID>_<model>.md`)

1. **Reviewer Model & Calibration Confirmation** (`A03–A06 = 0`, mid-scale revise `78–83`, `liked_M01` w/o NB1 `~91–93`).
2. **9 Automatic-Zero Gate Table (`AZ-1`..`AZ-9`)** — `PASS` / `FAIL` / `N/A (out of crop)` with exact visual evidence.
3. **3+ Concrete Visible Flaws BEFORE Scoring** — naming the **single worst flaw** and the exact **category deduction (`≥ 1 pt` each)**!
4. **Named Real-World Built Precedent Type** (mandatory for every approved render; showroom/CGI renders capped at `≤ 78`).
5. **7-Category 100-Point Score Breakdown Table** (listing engine-artifact deductions separately capped at `-4 pts` max total; showing raw + normalized score if `Z1–Z8`/`V_IN`/`V7R`/`CMP_*`) + **`APPROVE (Gold Tier)` / `APPROVE (Real-House Buildable)` / `REVISE` / `REJECT`** + concise surgical fixes if failing.
