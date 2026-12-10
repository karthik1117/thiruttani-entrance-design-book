# Blind Review — `R05_PI04_a3` (Block B Inside, `P04` Grid on locked `R05` Inside Host)

**Reviewer:** Independent Blind Reviewer #1 — Claude Opus 5.5 (`claude-opus-5-5`)
**Date:** 8 Dec 2026
**Scored against:** `docs/V9_RUBRIC_100.md` (Rev 3) + `docs/V9_CONSENSUS_BLUEPRINT.md` (Rev 2)
**Files opened (only):** candidate `attempts/R05_PI04_a3.png`; `refs/bases/CLEAN_V8_INSIDE_WIDE.png`; `approved/R05_V_IN.png` (locked host); `refs/parking_6_patterns_owner.png` (Grid, bottom-left); `V8_AMBITIOUS/approved/A04_V_IN.png` (grain anchor only). No other review, log or attempt was opened.
**Method:** full-frame read + 2–5× zoom crops (floor grain, gate, gate↔R / gate↔C2 junctions, C1 base, soffit) + pure-Python pixel diff against the host + pixel scans of the black-strip positions.

---

## 1. Calibration confirmation

- `A03_V1 / A05_V1 / A06_V1 / A04_V2 / A04_V_IN` = **0/100** (AZ-1/AZ-2/AZ-3 gimmicks). Note: `A04_V_IN` also carries an inside wall sconce, plaque box and a diamond frieze; I used it **only** as the grain anchor.
- Mid-scale REVISE anchor (clean, all AZ PASS, 4–5 real craft flaws) ≈ **76** (band 74–79 / 78–83 as quoted in §6).
- `liked_M01` without NB1 ≈ **91–93** (Gold).
- This candidate is clean and gimmick-free, but it has real gate-fit and paving-scale flaws, so I calibrate it toward the **upper mid-scale band**, not the Gold band.

## 2. Automatic-Zero Gates

| Gate | Result | Evidence |
|---|---|---|
| **AZ-1** Wall gimmicks | **PASS** | Inside `L–C1` and `C1–C2` carry only the 2 permitted continuous horizontal datum grooves. They run straight and crisp and meet the right-return wall grooves at the corner. Inside R stub face (left of gate) and the far-left side wall are plain ivory. No relief, jaali, diamonds or frames. |
| **AZ-2** Gate motif & mechanics | **PASS** | `G-C`: brushed SS frame with straight vertical teak-tone slats (~100 mm) on dark backing. No wall motif echoed. The wicket is at the **left end from inside** (correct). **3 hinges** are visible on the leaf's moving end stile, and the top and bottom rails run unbroken under the wicket. No floor post. |
| **AZ-3** Tap shrine / props | **PASS** (tap N/A in frame) | The tap belongs on the outside right stub and is not in this inside frame. No props, pots, kudams, troughs or raised pads. |
| **AZ-4** `2×3` granite & pattern | **PASS** (with deductions) | `P04` aligned stack bond. Grey and black lines run continuously in both directions and match the owner Grid sheet. Matte black strips are about 7% of pitch (fits 70 mm on 914 mm). A wider black perimeter band runs along the gate/wall line and both side walls. Light speckled grey, no gloss, no grass. Grain: at 2–5× zoom the fine leaf-loop micro-texture is visible, but it is **softer and lower-contrast than `A04_V_IN`**; at normal distance it reads as fine speckle, so it falls in the engine-artifact band (deducted, not zeroed). Module scale reads somewhat large (see Flaw 3); it is not definitive enough to zero. |
| **AZ-5** Structure, height & lights | **PASS** | 4 pillars match the base. Canopy silhouette is unchanged. Inside downlights read **1 – 3 – 1 – 2** (left of R; R–C2; C2–C1; C1–L) ✔. One level coping. Gate proud ≈ 42–53 px at about 4 px/in ≈ **10.5–13 in** ✔ (10–14 target). Soffit headroom above the gate is about 30 in ✔. |
| **AZ-6** Bans & text | **PASS** | No NB1 and no text anywhere. Soffit is flat plain ivory paint (R05 spec). No terracotta, no LED in grooves, no backlit panels, no plaque in frame. |
| **AZ-7** Outside slope/drains | **N/A** | Inside view. |
| **AZ-8** Inside courtyard truth | **PASS** | A thin continuous flush SS floor line runs at the floor edge in front of R, C2 and C1 and carries the gate's bottom rail. **Zero fixtures and zero sconces** on any inside face. Smooth matte-charcoal painted dado (R05 base A) ✔. Both grooves return around L into the right-return wall ✔. No invented steps or shelves. |
| **AZ-9** Host-identity lock | **PASS** | Pixel diff against `approved/R05_V_IN.png` shows only regeneration noise. Walls, grooves, gate type and slat layout, wicket, hinges, fascia, soffit, downlights, dado and the empty inside faces are all locked. R05's default is already `P04`, so the tested variable (paving) legitimately stays Grid. No drift beyond the variable. |

**All applicable AZ gates PASS → scoring proceeds.**

## 3. Concrete visible flaws (before scoring)

1. **WORST — Gate set in the jamb instead of overlapping on the inside face (Cat 3, −2, real).** From inside, the leaf's left stile and hinge knuckles sit tight against the inner arris of pillar R, and the right end of the frame stops flush against C2. The leaf reads as fitted *between* R and C2. A sliding leaf that must park behind `C1–C2` should run on the inside face and visibly overlap both jambs: a receiver lap at R and a pass in front of C2. This is the named "gate-in-jamb vs overlap" buildability conflict.
2. **Wicket pull too short (Cat 3, −1, real).** At about 4 px/in on the 7 ft leaf, the pull measures about 150 px ≈ **37 in**, not the specified **48 in**.
3. **Paving module reads oversized (Cat 4, −1, real; verify).** About 3.9 modules span the ~14 ft leaf at the gate line, which gives a long-side pitch of **~3.5 ft against the 3.0 ft nominal**. The rows' depth progression is internally consistent, so this is a scale drift, not a broken grid. The estimate carries ±10% measuring uncertainty, so it is deducted but not zeroed.
4. **Ambiguous duplicate SS strip at the wall base (Cat 3, −1, real).** A thicker raised SS strip runs along the dado foot of each bay and is **interrupted by pillars C1 and C2**, in addition to the thin continuous floor track. A fabricator cannot tell which one is the V-track. The broken strip reads like skirting trim inside the travel zone.
5. **Slight slat waviness / kinks in the main leaf (Cat 3, −1, real).** Several vertical slats in the right half of the leaf (centre-right) show soft bowing and a kinked edge. Real `G-C` aluminium slats run dead straight.
6. **Dado slightly low (Cat 2, −1, real).** The dado is about 56 px on a ~295 px (≈6 ft) wall, **≈14 in**, just under the 15–18 in band. The coping also reads as a thin flat cap with no visible inside fall or drip line (−1).
7. **No inside drainage cue (Cat 4, −1, real).** No perimeter channel and no fall cue away from the V-track are visible in the courtyard field.
8. **Sterile, zero-weathering "just-finished" CGI cleanliness (Cat 1, −2, real)** plus a slightly saturated, orange-leaning teak tone (Cat 6, −1).
9. **Engine artifacts (capped):** leaf-loop micro-grain visible on zoom but cleaner than `A04_V_IN` (**Cat 4, −2**); flat synthetic daylight and over-sharpened halo around the pillar/foliage edges at the soffit (**Cat 1, −1**). **Engine total −3 (≤ −4 cap ✔).**

## 4. Named real-world built precedent type

A contemporary independent-villa compound in a Chennai OMR / Anna Nagar West or Bangalore Whitefield-type plotted layout: plastered block compound walls with a painted charcoal splash dado and shallow horizontal plaster grooves, a brushed-SS framed sliding gate with vertical wood-coated aluminium slats, and a courtyard of light grey speckled (Sadarahalli-type) granite laid as an aligned grid with black granite strips. Plausible as built. It does not read as a showroom or resort portal, so the ≤78 showroom cap is **not** applied.

## 5. Score breakdown

Cat 5 (bench, garden, tap) is outside the inside frame → **N/A (out of crop)**. Max applicable = **90**.

| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | **17** | −2 sterile zero-weathering finish (real); −1 flat daylight / foliage halo (**engine**) |
| 2 | Wall & plaster crispness | 20 | **18** | −1 dado ≈14 in (<15 in); −1 coping fall/drip not legible |
| 3 | Gate & mechanics | 15 | **10** | −2 jamb-vs-overlap (worst); −1 pull ≈37 in vs 48 in; −1 duplicate broken SS base strip; −1 wavy slats |
| 4 | `2×3` pattern, slope & drainage | 15 | **11** | −2 zoom micro-grain (**engine**); −1 module scale ≈3.5 ft vs 3.0 ft; −1 no inside drain/fall cue |
| 5 | Bench, garden, tap | 10 | **N/A** | out of crop |
| 6 | Palette, lighting & sconce discipline | 10 | **9** | −1 teak slightly over-saturated/orange-leaning (correctly no inside sconces; soffit flat ivory) |
| 7 | Restraint, proportion & owner pride | 10 | **8** | −1 gate-fit reads unresolved to a discerning owner; −1 large, featureless courtyard field with no drainage logic |
| | **Raw total** | **90** | **73** | Engine deductions = −3 (cap −4 ✔) |
| | **Normalized** | **100** | **81** | round(73 / 90 × 100) = 81.1 |

## 6. Verdict

**`REVISE` — 81 / 100 (normalized; raw 73 / 90).** All applicable AZ gates PASS and the precedent is cited, but the score is below the 82 Real-House Buildable floor. As a single reviewer I cannot issue APPROVE in any case. Under §1.6, this is attempt **a3**: if the published lower-of-two score stays below 82, the render goes to `not_passed/` with this reason.

**Surgical fixes (if the host is re-opened):**
1. Show the leaf on the **inside face**: visibly lap about 4 in past pillar R onto a receiver and run in front of C2, with the 3–4 in clearance gap readable.
2. Make the wicket pull **48 in**.
3. Keep **one** flush, continuous SS V-track in front of the pillars and delete the broken raised SS strip at the bay bases.
4. Rescale the paving so about **5 modules** span the 15 ft leaf (3 ft long side), and add a thin flush perimeter channel or fall cue.
5. Use dead-straight slats, raise the dado to **15–18 in**, and show a legible coping drip.
6. Calm the teak saturation slightly.
