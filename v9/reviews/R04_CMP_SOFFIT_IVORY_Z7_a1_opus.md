# Blind Review — `R04_CMP_SOFFIT_IVORY_Z7_a1` (Soffit Paint A/B: warm-ivory `#E6D9C3`, Z7 crop)

**Reviewer:** Claude Opus 5.5 (`claude-opus-5-5`) — Independent Blind Reviewer #1, Rubric `V9_RUBRIC_100.md` Rev 3
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host lock `approved/R04_Z7.png`, candidate `attempts/R04_CMP_SOFFIT_IVORY_Z7_a1.png`. No other reviews, logs or generator notes read.
**Method:** Full-frame and 1:1 crops of the fascia drip, soffit and pillar head, colour sampling, and a per-pixel diff against the host lock. Change is confined to the soffit band (y≈235–385) plus the bounce-lit pillar head. The rest is sub-threshold noise, with only foliage re-synthesised.

## 1. Calibration confirmation
`A03/A05/A06/A04_V2/A04_V_IN` = 0 · mid-scale clean-but-flawed REVISE ≈ 74–83 · `liked_M01` without NB1 ≈ 90–93. Calibrated.

## 2. Automatic-Zero gates

| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | Visible bay is a smooth greige-taupe field inside a flat ivory border (`W-R` + `W-2T`). Pillar `C2` has only the triple collar grooves. No relief. |
| AZ-2 Gate truth | PASS (in crop) | `G-D`: wide charcoal horizontal slats below and a teak crown at the proud top under a brushed SS cap. No wall motif echoed. Wicket and hinges are out of crop (verified in parent). |
| AZ-3 Tap/props | N/A | Out of crop. |
| AZ-4 Granite | N/A | Out of crop. |
| AZ-5 Structure/lights/height | PASS | Pillar and canopy silhouette identical to the host. The 4 visible cast-in downlights are unlit and in identical positions. Gate proud is about 120 px over the coping, roughly 10–11 in taking the pillar as 14–15 in wide; clear air under the soffit is about 180 px, roughly 15–17 in. Both are within range. |
| AZ-6 Bans/text | PASS | Soffit is flat plain paint with zero wood strips. No fascia text, no terracotta, no text anywhere. |
| AZ-7 Outside slope | N/A | Out of crop. |
| AZ-8 Inside | N/A | Outside view. |
| AZ-9 Host lock | PASS | Diff confirms that only the soffit colour changed. Fascia 3-zone grooves, drip line, `C2` collars, sconce, wall frame and `G-D` are locked 1:1. |

### §5 `Z7` criteria
| Criterion | Result |
|---|---|
| 3-zone grooved fascia + underside drip | PASS |
| Flat plain-plastered rolled-paint soffit, zero wood strips | PASS |
| Nearest cast-in downlights visible | PASS (4) |
| Gate proud-top within 8–18 in (10–14 target) | PASS (about 10–11 in) |
| Clear air gap of at least 8 in (9 target) | PASS (about 15–17 in) |

## 3. Concrete visible flaws (before scoring)
1. **WORST: canopy loses its hierarchy.** The soffit renders peach-tan (sampled `#D8C0A2`) beside the pillar ivory (`#F2DFC8`), and the `C2` pillar head dissolves into it with no shadow reveal. The canopy underside, fascia band and column read as one undifferentiated cream mass. (Cat 2 −1, Cat 6 −1.)
2. **Drip reads as a painted line.** The fascia underside drip is a uniform dark stripe with no formed-recess depth shading. A mason cannot read its section. (Cat 2 −1.)
3. **Teak crown runs past the datum.** The proud teak band extends about 3 in below the wall coping datum instead of filling only the proud zone. The SS top cap reads as mirror chrome rather than brushed. (Cat 3 −2.)
4. **Soiling risk.** A pale soffit around cast-in downlights will show soot halos and monsoon streaking, which is a maintenance cost. (Cat 7 −1.)
5. *Engine artifacts (capped):* dead-uniform soffit fill with no roller texture or bounce gradient, painterly oversharpened foliage, and over-figured saturated teak grain. (−3 engine, within the −4 cap.)

## 4. Real-world precedent
Contemporary Chennai/Bangalore (Anna Nagar / JP Nagar type) villa gate portico: RCC canopy with banded fascia, ivory painted soffit with recessed downlights, ivory plaster pillars and an SS-framed slatted sliding gate. A common built type, and it does not read as a showroom.

## 5. Score (tight `CMP_*`/`Z7` crop, normalised)

| # | Category | Max | Earned | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | 17 | Engine −3 (capped) |
| 2 | Wall & plaster crispness | 20 | 18 | Painted-line drip −1; pillar/soffit merge −1 |
| 3 | Gate & mechanics | 15 | 13 | Teak crown below datum and chrome cap −2 |
| 4 | Granite/slope/drainage | 15 | N/A | Out of crop |
| 5 | Bench/garden/tap | 10 | N/A | Out of crop |
| 6 | Palette, lighting, sconce | 10 | 9 | Soffit tone drifts peach-tan −1 |
| 7 | Restraint & owner pride | 10 | 9 | Pale soffit soiling −1 |
| | **Raw** | **75** | **66** | |
| | **Normalised** | **100** | **88** | round(66/75×100) |

**Verdict: APPROVE, Gold Tier eligible (Opus leg: 88 / 100; all applicable AZ and §5 checks pass).** Under §1.2, final approval and tier need the independent Gemini review; the published score is the lower of the two.
**Worst visible flaw:** the canopy loses hierarchy, with a peach-tan soffit merging into the `C2` pillar head.

**Optional polish:** add a thin shadow reveal at the pillar-head/soffit junction, nudge the soffit toward a shaded true `#E6D9C3`, and give the drip a visible recessed section.
