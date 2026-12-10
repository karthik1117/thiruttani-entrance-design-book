# Blind Review — `R04_CMP_SOFFIT_CHARCOAL_V6_a1` (Opus)

**View:** `R04` `V6` seatless, soffit paint A/B. The test changes walnut to plain matte flat charcoal (`#2E3033`).
**Host lock:** `approved/R04_V6.png`
**Inputs read (blind):** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, `approved/R04_V6.png`, candidate PNG. No other reviews, logs or attempts were read.

## 1. Reviewer and calibration

- **Reviewer:** Claude Opus 5.5 (`claude-opus-5-5`), Independent Blind Reviewer #1.
- **Calibration confirmed:** `A03/A05/A06/A04_V2/A04_V_IN` = 0. A clean render with 4–5 real flaws scores about 76 (REVISE). `liked_M01` without NB1 scores about 90–93.
- **Frame type:** full-frame `V6` A/B (not a tight crop). All 7 categories apply (max 100).
- **Host-lock method:** I ran a pixel-difference map of host against candidate. The only solid change is the soffit plane. Everything else shows edge-only re-render noise, with no structural or positional drift.

## 2. Automatic-zero gates

| Gate | Result | Visual evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | Same as the host: ashlar V-grooves on `L–C1`, a bordered greige field on `C1–C2`, triple collar grooves on the pillars, a plain stub and a plain temporary wall. |
| AZ-2 Gate truth | PASS | `G-D` is unchanged: charcoal slats, teak crown, right-end wicket with 3 hinges, pull and lock, no floor post. |
| AZ-3 Tap/props | PASS | One stub bib tap at about 22 in (7 ft gate scale), flush dark pad, no props. |
| AZ-4 Granite/pattern | PASS (borderline) | `P01`, black strips, dark walking strip, both drains. Fine curly micro-grain is clearly visible in full sun. It is identical to the host and not multi-hop paisley, so it is treated as an engine artifact (maximum Cat 4 engine deduction). |
| AZ-5 Structure/lights | PASS | 4 pillars, canopy, tower and right wall unchanged. Downlights **2-1-3-1 = 7**, flush and unlit. Proud crown about 12 in, headroom well over 9 in. |
| AZ-6 Bans/text | PASS | Soffit is plain flat charcoal paint, with no slats or grain. `RATNAKALA NILAYAM` is spelled correctly. No NB1, terracotta or LED. Temporary wall is plain ivory with a charcoal base and 1 sconce. |
| AZ-7 Slope/drains | PASS | Seatless, no bench remnants. Road-edge and grade-break slot drains and the walking strip are present. |
| AZ-8 Inside | N/A (out of crop) | — |
| AZ-9 Host lock | PASS | Only the soffit colour changed (diff-verified). The 15 in-intent granite skirting on the front walls, the charcoal paint on the temporary wall, the gate, the pier and the P01 slope are all locked. |

## 3. Concrete visible flaws (each deducted)

1. **Worst flaw: the canopy reads as a heavy dark lid.** Four charcoal masses now stack in the upper frame: the grooved fascia band, the `#2E3033` soffit, the charcoal gate slats and the dark skirting. The 7 black downlight trims almost vanish against the charcoal, so the fittings lose legibility and the warm welcome the walnut soffit gave alongside the teak crown is lost. *Cat 7 −2, Cat 6 −1.*
2. **The soffit is rendered dead-flat**, with zero warm bounce or gradient from the sunlit light-grey paving below. A real soffit about 9 ft up over bright granite would lift visibly toward the front edge. *Cat 1 −1.*
3. **The front granite skirting reads about 10–11 in, not 15 in** (scaled against the 7 ft gate). This is inherited from the host. *Cat 2 −1.*
4. **The right-stub wash pad reads as a framed dark mat or grate tray**, not a flush flamed-granite 2×3 module (inherited). *Cat 5 −1.*
5. **The `G-D` charcoal slats read slightly flat and plastic**, with thin shadow joints. *Cat 3 −1.*

**Engine artifacts (separate, capped at −4):** curly paving and road micro-grain clearly visible in full sun (Cat 4 −3); flat synthetic daylight, over-sharpened foliage and crack-line texture in the skirting (Cat 1 −1). Total **−4** (cap reached).

## 4. Real-world precedent

Contemporary Coimbatore and Bangalore villa porch and gate canopies with dark-charcoal rolled-paint soffits and cast-in downlights over ivory plastered piers and SS-and-charcoal sliding gates. The charcoal-soffit portal is a common built type. It does not read as a showroom.

## 5. Score

| # | Category | Max | Score | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | 18 | −1 engine, −1 flat soffit |
| 2 | Wall and plaster | 20 | 19 | −1 skirting height |
| 3 | Gate and mechanics | 15 | 14 | −1 flat slats |
| 4 | Granite, slope, drains | 15 | 12 | −3 engine micro-grain |
| 5 | Bench, garden, tap | 10 | 9 | −1 pad reads as a tray; bench cleanly absent |
| 6 | Palette, lighting, sconces | 10 | 9 | −1 downlights lost on charcoal |
| 7 | Restraint and pride | 10 | 8 | −2 top-heavy charcoal stack |
| | **Total** | **100** | **89** | Engine total −4 (capped) |

> Arithmetic: 18 + 19 + 14 + 12 + 9 + 9 + 8 = **89 / 100**.

## Verdict: **APPROVE (Opus side, eligible for Gold Tier)**

This is a clean, faithful single-variable A/B. All AZ gates pass, the host lock holds and the score is ≥ 82. Final tier and the published score depend on the Neon blind review (the lower of the two is published).

**Owner A/B note (not a defect of the render):** the charcoal soffit is crisper and more modern. The walnut host is warmer and ties better to the `G-D` teak crown, and keeps the downlights visible. The charcoal version reads heavier from the road.
