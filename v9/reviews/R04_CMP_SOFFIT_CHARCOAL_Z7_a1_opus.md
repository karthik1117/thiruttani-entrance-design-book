# Blind Review — `R04_CMP_SOFFIT_CHARCOAL_Z7_a1` (Soffit Paint A/B: flat charcoal `#2E3033`, Z7 crop)

**Reviewer:** Claude Opus 5.5 (`claude-opus-5-5`) — Independent Blind Reviewer #1, Rubric `V9_RUBRIC_100.md` Rev 3
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host lock `approved/R04_Z7.png`, candidate `attempts/R04_CMP_SOFFIT_CHARCOAL_Z7_a1.png`. No other reviews, logs or generator notes read.
**Method:** Full-frame and 1:1 crops of the fascia drip, soffit and pillar head, colour sampling, and a per-pixel diff against the host lock. Change is confined to the soffit band (y≈235–385); the rest is sub-threshold noise, with only foliage re-synthesised.

## 1. Calibration confirmation
`A03/A05/A06/A04_V2/A04_V_IN` = 0 · mid-scale clean-but-flawed REVISE ≈ 74–83 · `liked_M01` without NB1 ≈ 90–93. Calibrated.

## 2. Automatic-Zero gates

| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | Smooth greige-taupe field inside a flat ivory border. `C2` has the triple collar grooves only. |
| AZ-2 Gate truth | PASS (in crop) | `G-D`: charcoal slats with a teak proud crown and SS cap. No wall motif. Wicket is out of crop (verified in parent). |
| AZ-3 Tap/props | N/A | Out of crop. |
| AZ-4 Granite | N/A | Out of crop. |
| AZ-5 Structure/lights/height | PASS | Silhouette identical to the host. The 4 visible cast-in downlights are unlit and in identical positions. Gate proud is about 10–11 in and clear air under the soffit about 15–17 in, unchanged from the host. |
| AZ-6 Bans/text | PASS | Flat plain charcoal paint (sampled `#2D2F2E`, effectively on target `#2E3033`) with zero wood strips. No text, no terracotta. |
| AZ-7 Outside slope | N/A | Out of crop. |
| AZ-8 Inside | N/A | Outside view. |
| AZ-9 Host lock | PASS | Diff confirms that only the soffit colour changed. Fascia, drip line, `C2`, sconce, wall frame and `G-D` are locked 1:1. |

### §5 `Z7` criteria
| Criterion | Result |
|---|---|
| 3-zone grooved fascia + underside drip | PASS |
| Flat plain-plastered rolled-paint soffit, zero wood strips | PASS |
| Nearest cast-in downlights visible | PASS (4; low contrast but legible) |
| Gate proud-top within 8–18 in (10–14 target) | PASS (about 10–11 in) |
| Clear air gap of at least 8 in (9 target) | PASS (about 15–17 in) |

## 3. Concrete visible flaws (before scoring)
1. **WORST: heavy dark stack and lost trims.** The black downlight trims nearly vanish into the charcoal soffit. A charcoal soffit stacked over the charcoal fascia centre and charcoal `G-D` slats makes a heavy, dark top mass that will absorb the downlight wash and darken the threshold at dusk. (Cat 6 −2.)
2. **Drip reads as a painted line.** The fascia underside drip has no formed-recess depth, and it barely separates from the charcoal soffit below it. (Cat 2 −1.)
3. **Teak crown runs past the datum.** The proud teak band extends about 3 in below the coping datum, and the SS top cap reads as mirror chrome rather than brushed. (Cat 3 −2.)
4. **Top-heavy in this narrow view.** The ivory fascia band, sandwiched between two dark planes, compresses the canopy; some families will find it gloomy. (Cat 7 −1.)
5. *Engine artifacts (capped):* soffit is a dead-flat CG fill (std ≈0.7, no roller texture or bounce gradient), plus painterly oversharpened foliage and over-figured saturated teak grain. (−3 engine, within the −4 cap.)

**Strengths (not scored separately):** the crisp ivory pillar-head silhouette against the dark soffit is the best column-to-slab read of the three soffit options, and a dark soffit hides soot and algae well over 10 years.

## 4. Real-world precedent
Contemporary Bangalore/Chennai villa portico with a dark-painted soffit and recessed downlights over an ivory plaster frame and a charcoal-and-teak SS sliding gate. A common built type, and it does not read as a showroom.

## 5. Score (tight `CMP_*`/`Z7` crop, normalised)

| # | Category | Max | Earned | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | 17 | Engine −3 (capped) |
| 2 | Wall & plaster crispness | 20 | 19 | Painted-line drip −1 |
| 3 | Gate & mechanics | 15 | 13 | Teak crown below datum and chrome cap −2 |
| 4 | Granite/slope/drainage | 15 | N/A | Out of crop |
| 5 | Bench/garden/tap | 10 | N/A | Out of crop |
| 6 | Palette, lighting, sconce | 10 | 8 | Trims lost, dark threshold −2 |
| 7 | Restraint & owner pride | 10 | 9 | Top-heavy dark stack −1 |
| | **Raw** | **75** | **66** | |
| | **Normalised** | **100** | **88** | round(66/75×100) |

**Verdict: APPROVE, Gold Tier eligible (Opus leg: 88 / 100; all applicable AZ and §5 checks pass).** Under §1.2, final approval and tier need the independent Gemini review; the published score is the lower of the two.
**Worst visible flaw:** the downlight trims nearly vanish into the charcoal soffit, and the dark soffit, fascia and slat stack weighs down the canopy and threshold.

**Optional polish:** use satin-white or SS downlight trims so they read against the charcoal, add a faint roller texture or bounce gradient, and give the drip a visible recessed section.
