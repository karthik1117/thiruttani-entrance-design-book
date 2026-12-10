# Blind Review — `R02_CMP_SOFFIT_WALNUT_Z6_a1` (Reviewer #1: Claude Opus 5.5)

**Render:** `attempts/R02_CMP_SOFFIT_WALNUT_Z6_a1.png` (1671×941)
**Host lock:** `approved/R02_Z6.png`
**Tested variable:** inside soffit paint, warm ivory → smooth plain matte dark walnut (`#463122` target)
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host PNG, candidate PNG. No other reviews, logs or attempts were opened.
**Date:** 8 Dec 2026

## 1. Reviewer & Calibration Confirmation
- Reviewer: Claude Opus 5.5 (`claude-opus-5-5`), Independent Blind Reviewer #1.
- Calibration accepted: `A03/A05/A06/A04_V2/A04_V_IN` = 0; mid-scale clean-but-flawed = 74–79; `liked_M01` without NB1 ≈ 90–93.
- View class: tight `CMP_*` on a Z6 host. Z6 §5 criteria apply.

## 2. Host-Lock Check
Grid pixel diff: change is confined to the top two rows (soffit plane, 15–67). Every cell below the soffit is at re-encode noise (6–15). Gate, grooves, dado, track, floor and downlights are locked 1:1.
Measured soffit colour: candidate ≈ `#5D4327`–`#5F4429` in daylight; host ≈ `#C7AB86`. That is a correct dark-walnut swap, with the reading lifted by sky bounce. It is brown, not terracotta.

## 3. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | PASS | Only the 2 permitted continuous horizontal U-grooves, carried across `C2–C1–L` and returning onto the built side wall. |
| AZ-2 | PASS | `G-F`: brushed SS frame, horizontal teak planks, SS mid-rail on the coping datum. Same as the host. |
| AZ-3 | N/A (out of crop) | — |
| AZ-4 | PASS (with deduction) | `P04` aligned grid with black strips, light grey. Leaf-swirl micro-grain visible at zoom, identical to the host. Engine-capped. |
| AZ-5 | PASS | Pillar positions locked. 4 flush unlit downlights, same as the host. Proud reveal ≈ 15 in (upper edge of band, deducted). Generous open air and sky between the gate top and the slab. |
| AZ-6 | PASS | Soffit is **100% smooth plain paint, zero wood strips or grain** (verified at 2× zoom). No text. No terracotta. |
| AZ-7 | N/A (out of crop) | — |
| AZ-8 | PASS | Continuous flush SS V-track behind `C2–C1–L`. 2-groove return around `L`. Charcoal dado. Zero inside fixtures. A light paving strip stays visible between every dado boot and the track lip (narrowest at `C1`/`C2` boots, about 1.5–2 in apparent; deducted). |
| AZ-9 | PASS | Only the soffit changed. |

**§5 Z6 criteria:** both groove returns PASS · charcoal dado PASS · flush SS V-track PASS · empty envelope PASS (tight at the boots).

## 4. Mandatory Concrete Flaws (each ≥ 1 pt)
1. **WORST: the gate envelope is tight at the `C2` and `C1` dado boots.** Only a ~1.5–2 in apparent paving sliver separates boot and track lip, short of a confident ~3–4 in (Cat 3, −1).
2. The gate proud reveal reads ≈ 15 in above the coping datum, which sits in the 15.1–18 in deduction band edge (Cat 3, −2).
3. The dark walnut soffit is flat and even, with no bounce gradation toward the open edge, so it reads slightly painted-on. It meets the ivory pillar heads with no shadow reveal or edge detail (Cat 1, −1; Cat 2, −1).
4. The datum grooves read a little like soft raised beads rather than crisp recessed 15–20 mm U-grooves (Cat 2, −1).
5. The inside paving has no distinct dark perimeter band between dado and track; the light sliver does that job (Cat 4, −1).
6. A dark soffit over a walnut gate and charcoal dado makes the canopy feel heavier and lower than the ivory host (Cat 6, −1; Cat 7, −1).

**Engine artifacts (capped −4 total):** leaf-swirl micro-grain on `P04` (Cat 4, −1); over-crisp foliage halos, flat synthetic daylight, dappled floor shadow pattern (Cat 1, −3).

## 5. Real-World Precedent
Chennai and Coimbatore contemporary villas with dark walnut or brown emulsion-painted portico soffits, cast-in downlights and ivory compound walls. This is a common built treatment with real precedent, and it does not read as a showroom.

## 6. Score
| # | Category | Max | Earned | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | 16 | −3 engine, −1 flat soffit |
| 2 | Wall & plaster crispness | 20 | 18 | −1 soffit/pillar junction, −1 bead-like grooves |
| 3 | Gate & mechanics | 15 | 12 | −2 proud ≈ 15 in, −1 tight boot clearance |
| 4 | Granite / track | 15 | 13 | −1 engine, −1 no perimeter band |
| 5 | Bench / garden / tap | 10 | N/A | out of crop |
| 6 | Palette & lighting | 10 | 9 | −1 heavy dark overhead |
| 7 | Restraint & pride | 10 | 9 | −1 lower perceived headroom |
| | **Raw (applicable)** | **90** | **77** | Engine total −4 (at cap) |
| | **NORMALIZED SCORE** | | **86 / 100** | |

## 7. Verdict: **PASS — APPROVE-ELIGIBLE (Real-House Buildable band, 82–87)**
All applicable AZ and §5 Z6 criteria pass. Under §1.2, a single reviewer cannot issue the final APPROVE. The published score is the lower of this score and Gemini 4 Neon's. Real-House Buildable needs the higher score ≥ 85, which this review meets.

**Worst visible flaw:** tight ~1.5–2 in apparent clearance between the `C2`/`C1` dado boots and the V-track lip. It is still open, but thin.

**Owner A/B note:** walnut paint is buildable and honest. The ivory host reads calmer and taller under this canopy. The walnut version matches the R01/R04/R06 family soffit tone better.
