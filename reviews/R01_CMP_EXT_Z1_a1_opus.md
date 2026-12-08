# R01_CMP_EXT_Z1_a1 — Blind Review #1 (Claude Opus 5.5) — Rubric V9.3 Rev 3

**Candidate:** `attempts/R01_CMP_EXT_Z1_a1.png` (1536×1024)
**Host lock:** `approved/R01_Z1.png`
**Tested variable (single A/B change):** Series A `16 in` smooth charcoal painted dado → **Series B `15 in` dark flamed granite skirting**, with vertical butt joints and pillar boot wraps.
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, the host and the candidate PNG. No other reviews, logs or attempts were read.

## 1. Reviewer and calibration
- Reviewer: Claude Opus 5.5 (`claude-opus-5-5`), blind reviewer #1.
- Calibration anchors: A03/A05/A06/A04_V2/A04_V_IN = 0; hypothetical clean render with 4–5 real flaws = 76 (REVISE); `liked_M01` without NB1 = 90–93.
- Engine micro-grain calibration: the dual-approved `approved/R04_Z2.png` paving shows the same level of `gpt-image-1` loop micro-grain. That level is treated as an engine artifact (deducted, capped), not as an AZ-4 fail.
- Method: a block-wise pixel diff of host and candidate (64 px blocks). Walls, frame, flutes, coping, soffit, sconce and bench geometry differ by only 3–7/255 (re-encode level). The skirting band differs by 8–16, as expected. **The paving rows also differ by 10–15**: the floor was re-textured even though it was not the tested variable.

## 2. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | `L–C1` has one flat raised ivory frame (inherited). `C1–C2` has straight flutes at ~150 mm pitch (inherited). The granite skirting is a splash base and is exempt from the 1-move count. No relief over 20 mm. |
| AZ-2 Gate motifs/mechanics | N/A (out of crop) | No gate in frame. |
| AZ-3 Tap shrines/props | N/A (out of crop) | No tap or pad in frame. No props. |
| AZ-4 Granite pattern truth | PASS (engine-penalised) | `P01` running bond, black strips and pillar border are geometrically 1:1 with the host. Light speckled grey. The scribble-loop micro-grain is at the same level as the approved `R04_Z2` host, so it is deducted in Cat 1/4 rather than auto-zeroed. No gloss, no grass. |
| AZ-5 Structure/height/lights | PASS | `C1` position and canopy edge unchanged. 2 unlit downlights match the host. Coping level unchanged. Gate proud: N/A (out of crop). |
| AZ-6 Hard bans/text | PASS | No text, no NB1, no terracotta. Soffit is plain plaster. No LED in grooves. |
| AZ-7 Slope/drains/path | N/A (out of crop) | Not a V5/PO view. |
| AZ-8 Inside courtyard | N/A (out of crop) | Exterior view. |
| AZ-9 Host-identity lock | PASS | Frame, flutes, coping, sconce, bench position and form, soffit and downlights match the host. Paving geometry matches. Only the base changed in form. The paving and bench **surface texture** drift is material rendering, not position/form. It is deducted below as an A/B confound. |

## 3. Concrete visible flaws (each deducts ≥ 1 pt)
1. **WORST — the tested material does not read as flamed granite.** At 1:1 and at full-frame distance, the new skirting shows white scribble/squiggle loops like crumpled foil or terrazzo, not the fine pitted crystal of flamed black granite. The owner cannot judge the real Series B finish from this. **Cat 1 −2 (real).**
2. **The non-tested paving was re-textured (A/B confound).** The host `P01` slabs had a calm fine crinkle. The candidate's slabs carry louder loop micro-grain (paving-row diff 10–15 vs 3–5 on the walls). A side-by-side shows a floor change as well as the base change. **Cat 4 −2 (real).**
3. **The bench slab material drifted.** The host's streaked flamed-granite bench top and nose are now loop-swirl granite. Form and position are unchanged. **Cat 5 −1.**
4. **Two stone datums.** The `C1` pillar boot top sits ~2 in below the wall-skirting top line (inherited from the host's dado datum). In cut stone this leaves two skirting courses that do not share one level, which a mason would normally unify. **Cat 2 −1.**
5. **The base is visually busier.** The white-flecked near-black band competes with the calm ivory raised frame more than Series A did. **Cat 7 −1.**
- **Engine artifacts (separate, capped −4):** scribble-loop micro-grain on the paving, bench and skirting (Cat 1 −1, Cat 4 −2); slightly flat synthetic daylight (Cat 1 −1). **Total −4.**

## 4. Real-world built precedent
Contemporary independent-villa compound walls in Chennai (Anna Nagar, ECR) and Bangalore (JP Nagar, Whitefield): an ivory plastered wall with a flush black flamed-granite splash skirting wrapping the RCC pillars, a floating black-granite thinnai bench and a flat plastered canopy soffit with cast-in downlights. This is a common builder-villa entrance and does not read as a showroom (the ≤ 78 cap does not apply).

## 5. Score (tight `CMP_*` crop; normalised)
| # | Category | Max | Applicable | Earned | Deductions |
|---|---|---:|---|---:|---|
| 1 | Photorealism & believability | 20 | Yes | 16 | engine −2; skirting not reading as flamed granite −2 |
| 2 | Mason-buildable wall & plaster | 20 | Yes | 19 | pillar-boot vs wall-skirting datum step −1 |
| 3 | Gate & mechanics | 15 | N/A (out of crop) | — | — |
| 4 | Granite pattern, slope & drainage | 15 | Yes (paving only) | 11 | engine −2; paving re-texture A/B confound −2 |
| 5 | Bench / garden / tap | 10 | Yes (bench only) | 9 | bench slab material drift −1 |
| 6 | Palette, lighting & sconces | 10 | Yes | 10 | — |
| 7 | Restraint, proportion, pride | 10 | Yes | 9 | busier speckled base −1 |
| | **Raw** | | **85** | **74** | engine total −4 (at cap) |
| | **Normalised** | | | **87 / 100** | round(74/85×100) |

**§5 `Z1` criteria:** PASS. Crisp flat raised border return (≤ 15 mm), clean `C1` pillar junction, weathered coping with drip edge, and the exterior Series B base are all shown.

## Verdict: **APPROVE (Opus #1: 87, Real-House Buildable eligible)**
All applicable AZ gates and §5 criteria pass and a precedent is cited. A single review cannot approve on its own: the published score is the lower of Opus and Neon.

**Fixes if a re-roll is wanted for a cleaner A/B:** lock the paving and bench textures pixel-for-pixel to the host, and change only the base band. Render the skirting as fine flamed black granite (pinpoint grey-white crystal, matte, no loops), with butt joints every ~2–3 ft. Optionally raise the pillar boot top to the wall-skirting datum.
