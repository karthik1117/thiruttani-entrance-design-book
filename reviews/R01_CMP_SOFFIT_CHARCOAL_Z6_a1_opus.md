# Blind Review — `R01_CMP_SOFFIT_CHARCOAL_Z6_a1` (Opus)

**View:** `R01` `Z6` inside run-back, soffit paint A/B. The test changes walnut to plain matte flat charcoal (`#2E3033`).
**Host lock:** `approved/R01_Z6.png`
**Inputs read (blind):** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, `approved/R01_Z6.png`, candidate PNG. No other reviews, logs or attempts were read.

## 1. Reviewer and calibration

- **Reviewer:** Claude Opus 5.5 (`claude-opus-5-5`), Independent Blind Reviewer #1.
- **Calibration confirmed:** `A03/A05/A06/A04_V2/A04_V_IN` = 0. A clean render with 4–5 real flaws scores about 76 (REVISE). `liked_M01` without NB1 scores about 90–93.
- **Frame type:** tight `CMP_*` on a `Z6` inside crop. In frame: Cat 1, 2, 3, 4 (inside paving and track; slope and outside drains out of crop), 6, 7, for 90 raw points. **Cat 5 (bench, garden, tap) is N/A (out of crop)**. The score is normalized to /100.
- **Host-lock method:** I ran a pixel-difference map of host against candidate. The solid change is the soffit plane only. Walls, grooves, dado, pillars, gate and track show edge-only noise. There is slight joint re-spacing in the far-right paving rows (flaw 3).

## 2. Automatic-zero gates

| Gate | Result | Visual evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | Only the 2 permitted continuous inside datum grooves on `C2–C1` and `C1–L`, plus the return wall. Pillars are plain. |
| AZ-2 Gate truth | PASS | G-A: SS frame, horizontal walnut-teak planks, 2 SS bars at about 1/3 and 2/3 height, continuous bottom rail on the track. No floor post. The wicket is out of crop. |
| AZ-3 Tap/props | N/A (out of crop) | No inside tap (correct). |
| AZ-4 Granite/pattern | PASS (borderline) | Inside `P01` running bond with black strips, light grey honed finish. Curly micro-grain matches the host, so it is treated as an engine artifact. No paisley loops, no gloss. |
| AZ-5 Structure/lights | PASS | Pillar positions and canopy silhouette unchanged. 4 inside downlights in crop, the same count and positions as the host. |
| AZ-6 Bans/text | PASS | Soffit is plain flat charcoal paint, with no slats or grain. No text. No LED in grooves. |
| AZ-7 Slope/drains | N/A (out of crop) | Inside view. |
| AZ-8 Inside truth | PASS | Continuous flush SS V-track runs along the base of `C2–C1–L`. Both grooves return continuously onto the built return wall. A smooth charcoal painted dado of about 16 in sits within 15–18 in. **No fixtures, sconces or pipes on any inside face.** The 3–4 in travel envelope is empty. |
| AZ-9 Host lock | PASS | Only the soffit colour changed. Inside grooves, the 16 in charcoal dado, G-A gate, SS V-track and P01 floor are locked (minor joint re-spacing at the far right is deducted in Cat 4, not treated as an identity change). |

### §5 `Z6` pass criteria

| Criterion | Result |
|---|---|
| Both continuous horizontal groove returns meeting the built return wall around `L` | PASS |
| Exact inside base (smooth charcoal painted dado) | PASS |
| Flush recessed SS 304 floor V-track | PASS (reads slightly proud, see flaw 4) |
| 100% empty 3–4 in travel envelope, zero inside wall fixtures | PASS |

## 3. Concrete visible flaws (each deducted)

1. **Worst flaw: the charcoal soffit is dead-flat with no bounce gradient**, even though bright light-grey paving is directly below. It also merges visually with the charcoal grooved inside fascia band, so from inside the 3-zone canopy collapses into one dark mass. *Cat 1 −1, Cat 7 −1.*
2. **The downlights read as slim black surface-mount puck discs.** The nearest fitting (top left) shows rim thickness and an elliptical lip rather than a flush cast-in trim. On charcoal they read as black discs. *Cat 6 −1.*
3. **Paving joints have drifted slightly in the far-right rows** next to the return wall. The rows are re-spaced compared with the host (diff-map visible). The pattern is still `P01`. *Cat 4 −1.*
4. **The SS floor track reads as a slightly proud rail-on-channel strip** along the dado, not a dead-flush recessed V-track (largely inherited). *Cat 3 −1.*
5. **The gate's walnut figure is a repetitive high-contrast printed "cathedral" grain** that reads like laminate. *Cat 3 −1.*
6. **The two datum grooves render as thin scored pencil lines** rather than 10–12 mm shadowed channels, so the arrises are soft. *Cat 2 −1.*

**Engine artifacts (separate, capped at −4):** curly paving micro-grain (Cat 4 −2); over-sharpened foliage and flat synthetic daylight (Cat 1 −1). Total **−3**.

## 4. Real-world precedent

The inside of a contemporary Chennai or Bangalore independent-house compound: plastered block compound wall with horizontal datum grooves and a charcoal elastomeric dado, an SS-framed timber sliding gate on a flush floor track, and a painted RCC portal canopy soffit with cast-in downlights. It is a common built type.

## 5. Score

| # | Category | Max | Score | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | 18 | −1 engine, −1 flat soffit |
| 2 | Wall and plaster | 20 | 19 | −1 soft groove arrises |
| 3 | Gate and mechanics | 15 | 13 | −1 track reads proud, −1 laminate grain |
| 4 | Granite and track (inside) | 15 | 12 | −2 engine micro-grain, −1 joint drift |
| 5 | Bench, garden, tap | 10 | N/A | out of crop |
| 6 | Palette, lighting, sconces | 10 | 9 | −1 puck-like downlights |
| 7 | Restraint and pride | 10 | 9 | −1 3-zone canopy collapses to a dark mass |
| | **Raw** | **90** | **80** | |
| | **Normalized** | **100** | **89** | round(80 / 90 × 100) = 89 |

## Verdict: **APPROVE (Opus side, eligible for Gold Tier)**

All applicable AZ gates and §5 `Z6` criteria pass, the host lock holds, and the normalized score of 89 is ≥ 82. Final tier and the published score depend on the Neon blind review (the lower of the two is published).

**Owner A/B note:** from inside, the charcoal soffit makes the canopy read as one dark band with the charcoal fascia groove zone. The walnut host keeps the zones legible and feels warmer over the courtyard.
