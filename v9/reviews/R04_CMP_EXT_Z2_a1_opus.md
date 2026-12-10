# R04_CMP_EXT_Z2_a1 — Blind Review #1 (Claude Opus 5.5) — Rubric V9.3 Rev 3

**Candidate:** `attempts/R04_CMP_EXT_Z2_a1.png` (1536×1024)
**Host lock:** `approved/R04_Z2.png`
**Tested variable (single A/B change):** Series B `15 in` dark flamed granite skirting → **Series A `16 in` smooth matte-charcoal painted plaster dado**.
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, the host and the candidate PNG. No other reviews, logs or attempts were read.

## 1. Reviewer and calibration
- Reviewer: Claude Opus 5.5 (`claude-opus-5-5`), blind reviewer #1.
- Calibration anchors: A03/A05/A06/A04_V2/A04_V_IN = 0; hypothetical clean render with 4–5 real flaws = 76 (REVISE); `liked_M01` without NB1 = 90–93.
- Method: a block-wise pixel diff of host and candidate (64 px blocks). The gate, `C1–C2` panel and border, collar grooves, sconces, fascia and soffit differ by only 2–7/255 (re-encode level). The base band differs by 14–25, as intended. The paving differs by ~12 (the surface was re-textured while its geometry stayed 1:1). The `L–C1` ashlar differs by 7–11 (slight shading drift; joint layout unchanged).

## 2. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | `L–C1` has flush single-tone staggered ashlar V-grooves (1 move). `C1–C2` has a greige-taupe field in a flat ivory border (1 move). Pillars have only the triple collar grooves. The painted dado is exempt. |
| AZ-2 Gate motifs/mechanics | PASS (wicket out of crop) | `G-D`: wide charcoal horizontal slats, a warm teak proud crown and a brushed SS top rail. No wall motif is copied. No floor post. The wicket end is out of crop. |
| AZ-3 Tap shrines/props | N/A (out of crop) | No tap or pad in frame. No props. |
| AZ-4 Granite pattern truth | PASS (engine-penalised) | `P01` geometry, black strips and the full-width SS slot line are 1:1 with the host. Light grey. Loop micro-grain is at the level of the approved host, so it is deducted rather than zeroed. No gloss, no grass. |
| AZ-5 Structure/height/lights | PASS | `C1`, `C2` and the canopy are unchanged. 3 unlit downlights match the host. Gate proud ≈ 11 in above coping (target 10–14). Headroom ≈ 2 ft (≥ 9 in). |
| AZ-6 Hard bans/text | PASS | No text, no NB1, no terracotta. The fascia is the 3-zone grooved charcoal band. Soffit is plain plaster. |
| AZ-7 Slope/drains/path | N/A (out of crop) | — |
| AZ-8 Inside courtyard | N/A (out of crop) | Exterior view. |
| AZ-9 Host-identity lock | PASS | Only the base changed in form. The dado top is level at the host datum across `L–C1`, `C1`, `C1–C2` and `C2`, and the pillar boots are flush. All other elements are locked. |

## 3. Concrete visible flaws (each deducts ≥ 1 pt)
1. **WORST — the non-tested paving was re-textured (A/B confound).** The slab surface carries slightly louder, higher-contrast scribble loops than the host (diff ~12 across every paving block). A side-by-side shows a small floor change as well as the tested base change. **Cat 4 −1 (real).**
2. **The dado reads CG-flat.** It is a perfectly uniform black with no elastomeric orange-peel texture or light falloff, so it reads more like vinyl than painted plaster. **Cat 1 −1.**
3. **The charcoal `C2` boot merges with the charcoal gate slats.** The pillar's right edge almost disappears into the gate's lower mass. **Cat 6 −1.**
4. **Sliver ashlar course above the dado (inherited).** The bottom `L–C1` ashlar course is cut to a ~6 in strip directly above the dado line, an awkward cut course for the mason. **Cat 2 −1.**
5. **The teak crown runs slightly below the coping (inherited).** The teak band's lower edge sits ~2–3 in below the coping top line, so it is not purely inside the proud zone. **Cat 3 −1.**
6. **The lower-right reads dark and heavy.** The charcoal dado, charcoal gate and charcoal fascia make that corner visually weighty. **Cat 7 −1.**
- **Engine artifacts (separate, capped −4):** loop micro-grain on the paving (Cat 4 −2); slightly flat synthetic daylight and sky (Cat 1 −2). **Total −4.**

## 4. Real-world built precedent
Bangalore (Whitefield, Sarjapur) and Chennai (OMR) contemporary independent villas: an ivory plastered compound wall with a smooth charcoal painted plinth band, a taupe accent bay in an ivory border, collar-grooved pillars, and a charcoal-slat SS sliding gate with a timber crown. This is a very common real build and does not read as a showroom.

## 5. Score (tight `CMP_*` crop; normalised)
| # | Category | Max | Applicable | Earned | Deductions |
|---|---|---:|---|---:|---|
| 1 | Photorealism & believability | 20 | Yes | 17 | engine −2; CG-flat dado −1 |
| 2 | Mason-buildable wall & plaster | 20 | Yes | 19 | sliver ashlar course −1 |
| 3 | Gate & mechanics | 15 | Yes (partial) | 14 | crown below coping −1 |
| 4 | Granite pattern, slope & drainage | 15 | Yes | 12 | engine −2; paving re-texture −1 |
| 5 | Bench / garden / tap | 10 | N/A (out of crop) | — | — |
| 6 | Palette, lighting & sconces | 10 | Yes | 9 | `C2` boot merges with gate −1 |
| 7 | Restraint, proportion, pride | 10 | Yes | 9 | heavy dark lower-right −1 |
| | **Raw** | | **90** | **80** | engine total −4 (at cap) |
| | **Normalised** | | | **89 / 100** | round(80/90×100) |

**§5 `Z2` criteria:** PASS. The second bay layout is distinct, the Series A base is shown, the visitor apron is kerb-free and open, the crest drain has a straight `P01` closure, and no wall pattern is carried onto the gate.

## Verdict: **APPROVE (Opus #1: 89, Gold-tier eligible)**
All applicable AZ gates and §5 criteria pass and a precedent is cited. The final tier uses the lower of the Opus and Neon scores.

**Optional polish:** keep the paving texture pixel-locked to the host. Give the dado a faint elastomeric texture or sheen, and a 10–15 mm darker shadow return at `C2` so the pillar edge reads against the gate.
