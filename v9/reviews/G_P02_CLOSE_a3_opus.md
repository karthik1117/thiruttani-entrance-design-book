# Blind Review — `G_P02_CLOSE_a3` (Block B `2×3 ft` Granite Pattern Detail Proof, `P02` Herringbone)

**Reviewer:** Independent Blind Reviewer #1 — Claude Opus 5.5 (`claude-opus-5-5`), Rev 3 rubric (`V9_RUBRIC_100.md` V9.3)
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, `refs/parking_6_patterns_owner.png`, `attempts/G_P02_CLOSE_a3.png` only. No other reviews, logs or attempts were opened.
**Date:** 8 Dec 2026

## 1. Calibration confirmation
- `A03_V1`, `A05_V1`, `A06_V1`, `A04_V2`, `A04_V_IN` = **0/100**.
- Mid-scale REVISE anchor = **74–79** (`76`).
- `liked_M01` without NB1 + owner paving = **~90–93**.

## 2. Measurements / observations
- **Herringbone geometry:** Joint families run at image slopes ≈ −0.56 and +0.69. Assuming the joints are perpendicular in plan, this solves to a plan angle of **~41–42°** → a true ~45° / 90°-interlocking herringbone ✔. L-junction interlock is consistent across the landing and the near field.
- **Slab proportion:** A moment-based face measurement of six near-field slabs gives ratios of 1.37–2.58 (mean ≈ 1.9). Perspective convergence makes this noisy, so I can't call an exact-pitch failure. Visually, several slabs read **longer than 3:2 (≈1.7–2:1)**.
- **Closure at drain and wall base:** The slabs are cut diagonally straight into a single ~70 mm black strip on each side of the drain (band ≈ the same pixel width as a field strip, ~12 px). There is **no wide straight bedded rectangular closure band** (blueprint §6.2 P02: "MUST terminate into wide straight, fully bedded rectangular closure bands at road, crest & walking strip"). A straight dark margin does exist, so the literal AZ-4 trigger ("missing straight closure margins") is not met, and this is scored as a heavy Cat 4 / Cat 7 deduction.
- **Grade break:** Same planar perspective progression across the drain; no legible slope change.

## 3. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | **PASS** | Same host walls: 1 horizontal groove move on `L–C1`; 1 charcoal vertical strip beside `C2`. No relief. |
| AZ-2 | **N/A (out of frame)** | |
| AZ-3 | **N/A (out of frame)** | |
| AZ-4 | **PASS (marginal)** | Correct herringbone family, light speckled grey, continuous black strips, straight (but narrow) dark margins at the drain. Engine micro-curl texture is louder than P01 but still fine-scale, not multi-hop paisley → Cat 1/4 penalty. Slab ratio is borderline, not provably off. |
| AZ-5 | **PASS (visible part)** | Pillar positions unchanged. |
| AZ-6 | **PASS** | No text or bans. |
| AZ-7 | **PASS (partial)** | Full-width continuous SS crest drain; ≥ 4 ft landing band present. Road drain and walking strip are out of crop. |
| AZ-8 | **N/A** | |
| AZ-9 | **PASS** | Host identical; only the paving varies. |

## 4. Concrete visible flaws (before scoring)
1. **WORST — Sliver cuts against a single narrow strip at the crest drain and dado base (Cat 4, −3):** Dozens of small acute triangle offcuts (legs visibly ~100–200 mm) line both edges of the drain and the wall base. On a 17–29 % driveway slope under turning tyres, these unrestrained slivers rock and crack. The required wide straight bedded closure band is missing.
2. **45° herringbone on the vehicle ramp (Cat 7, −2):** This is the blueprint's own "#3 dramatic alt", with 16 % / 18 % waste and joints fighting the tyre path. The near field reads busy and restless against the calm R05 host.
3. **Slab proportions read elongated (Cat 4, −1):** Many faces look ~1.7–2:1 rather than the locked 3:2 (836 × 532 mm).
4. **Slope / grade break not legible (Cat 4, −2):** The field below the drain is coplanar with the landing.
5. **Gate-bay sliver beyond `C2` (Cat 7, −1):** Paving recedes through the `C2–R` opening with no gate or rail.
6. **Showroom-clean strips and joints (Cat 1, −1);** wall drifts peach (Cat 6, −1).
7. **Engine artifacts (capped):**
   - Squiggly micro-curl grain clearly visible at normal viewing size in the near field (Cat 1 −2, Cat 4 −1).
   - Flat synthetic light (Cat 1 −1).
   - **Engine total = −4 (cap).**

## 5. Real-world built precedent
Herringbone granite is used on Indian villa forecourts, but on sloped car ramps local practice frames it inside wide straight granite bands. As rendered (no wide bands), it reads more like a catalogue swatch than a built South Indian street precedent.

## 6. Score (Cat 3 & Cat 5 N/A)
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | **16** | −3 engine; −1 showroom-clean |
| 2 | Wall & plaster | 20 | **18** | −1 faint groove band; −1 soft boot junction |
| 4 | Pattern, slope & drainage | 15 | **8** | −1 engine; −3 slivers / no wide closure; −2 slope unreadable; −1 elongated faces |
| 6 | Palette & lighting | 10 | **9** | −1 peach drift |
| 7 | Restraint & owner pride | 10 | **7** | −2 busy 45° on ramp; −1 gate-bay sliver |
| | **Raw** | **75** | **58** | |
| | **Normalised** | **100** | **77** | 58 / 75 × 100 = 77.3 |

**Opus verdict: REJECT (77 / 100 < 82; REVISE band; zero AZ fails).** Because this is attempt `a3`, archive it to `not_passed/` with this honest score unless the lower dual score says otherwise.

**Worst visible flaw:** diagonal sliver cuts butt straight into a single ~70 mm strip at the crest drain and wall base, with no wide straight bedded closure band.

**Surgical fixes (if ever re-run):**
- Add a ≥ 150–300 mm straight bedded light-grey (or black) rectangular closure band on both sides of the crest drain and along the dado base, and stop the herringbone against it with no piece smaller than half a module.
- Hold true 3:2 faces.
- Make the grade change visible at the drain.
- Close or hide the `C2–R` sliver.
