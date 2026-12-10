# Blind Review — `R03_CMP_IN_BASE_ALT_a3` (Reviewer #1: Claude Opus 5.5)

**Render:** `attempts/R03_CMP_IN_BASE_ALT_a3.png` (1672×941)
**Host lock:** `approved/R03_Z6.png`
**Tested variable:** inside base, `16 in` charcoal dado → `~5 in` flush floor-matched grey granite offcut skirting
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host PNG, candidate PNG. No other reviews, logs or attempts were opened.
**Date:** 8 Dec 2026

## 1. Reviewer & Calibration Confirmation
- Reviewer: Claude Opus 5.5 (`claude-opus-5-5`), Independent Blind Reviewer #1.
- Calibration accepted: `A03/A05/A06/A04_V2/A04_V_IN` = 0; mid-scale clean-but-flawed = 74–79 (REVISE); `liked_M01` without NB1 ≈ 90–93.
- View class: tight `CMP_*` inside view. Z6 §5 criteria apply in full, because the slot is a Z6 host swap.

## 2. Host-Lock Check (pixel diff, 8×6 grid, mean abs RGB diff)
Change is confined to the wall-base row (cells 43–84). Every other cell is at re-encode noise (3–17), so camera, gate, grooves, soffit, downlights and floor are locked 1:1. The single variable was respected.

## 3. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | PASS | Only the 2 permitted continuous inside datum grooves on `L–C1` & `C1–C2`, returning onto the built side wall. No reliefs. |
| AZ-2 | PASS | `G-B` matte-black frame + horizontal teak planks, identical to the host. No wall motif on the gate. Wicket is out of crop. |
| AZ-3 | N/A (out of crop) | No tap or pad is in frame. |
| AZ-4 | PASS (with deduction) | `P01` running bond, black strips intact, light grey. Faint leaf-swirl micro-grain shows at 3×+ zoom and is identical to the host. Engine-capped. |
| AZ-5 | PASS | 3 pillars in frame (`C2, C1, L`) with locked positions. 4 unlit downlights, same as the host. Coping datum is level. |
| AZ-6 | PASS | Flat charcoal soffit with no slats. No text. No terracotta. |
| AZ-7 | N/A (out of crop) | Inside view. |
| **AZ-8** | **FAIL** | At **Pillar `C1`** the new granite skirting boot sits **directly on the back lip of the SS V-track, with zero visible paving or border gap** (verified at 7× zoom). Along both bays and at `C2` there is a clear ~3–4 in dark border strip between base and track, but `C1`'s boot projects through that whole strip. The leaf rides on that track, so its inside face would bind against `C1`. This breaks "anything projecting into ~3–4 in travel clearance" and the Z6 "100% empty travel envelope". The skirting top edge also reads as a slightly proud ledge, not a sealed flush joint, which makes the conflict worse. |
| AZ-9 | PASS | Only the inside base changed. |

**§5 Z6 criteria:** both groove returns PASS · inside base type (5 in grey offcut) PASS · flush SS V-track PASS · **100% empty ~3–4 in envelope: FAIL at C1**.

> **Host note (for the orchestrator, not scored here):** the same contact is visible in host `approved/R03_Z6.png`: `C1`'s dark boot also meets the track lip. The candidate copied the host geometry faithfully, so the defect comes from the host. A re-audit of the host's `C1` clearance is recommended. The brief's statement "clear ~4–5 in paving gap in front of all 3 pillar boots" is **not true at `C1`** in either image.

## 4. Mandatory Concrete Flaws (each ≥ 1 pt)
1. **WORST: `C1` skirting boot meets the V-track lip with zero clearance envelope** (Cat 3, −3; AZ-8 trigger).
2. The granite skirting shows a visible top ledge (reads ~10 mm proud of the plaster) instead of being recessed flush within the finish build-up with a sealed flush joint (Cat 2, −1).
3. The skirting top line wavers slightly at the butt joints along `C1–L` (small steps), so it is not a dead-straight datum (Cat 2, −1).
4. Light grey skirting against warm ivory plaster reads cold and disconnected. Joint spacing is irregular, about 3 short pieces per bay (Cat 6, −1; Cat 7, −1).

**Engine artifacts (capped −4 total):** leaf-swirl micro-grain on `P01` field (Cat 4, −1); over-sharpened, crunchy foliage and flat synthetic daylight (Cat 1, −3).

## 5. Real-World Precedent
Plausible type: Chennai / Bangalore contemporary independent-villa inner forecourts that use a granite-offcut skirting under emulsion-painted compound walls with a recessed SS sliding-gate track. The precedent is valid, but it does not rescue the AZ-8 failure.

## 6. Score
| # | Category | Max | Earned | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | 17 | −3 engine |
| 2 | Wall & plaster crispness | 20 | 18 | −1 proud ledge, −1 wavering top line |
| 3 | Gate & mechanics | 15 | 12 | −3 C1 track contact |
| 4 | Granite / track | 15 | 14 | −1 engine |
| 5 | Bench / garden / tap | 10 | N/A | out of crop |
| 6 | Palette & lighting | 10 | 9 | −1 cold grey vs ivory |
| 7 | Restraint & pride | 10 | 9 | −1 choppy joint rhythm |
| | **Raw (applicable)** | **90** | **79** | Engine total −4 (at cap) |
| | **Shadow normalized** | | **88** | informational only |
| | **PUBLISHED SCORE** | | **0 / 100** | AZ-8 fail |

## 7. Verdict: **REJECT** (AZ-8 / Z6 §5 travel-envelope fail)
**Worst visible flaw:** `C1`'s granite skirting boot sits on the V-track lip with no ~3–4 in gate travel envelope.

**Surgical fixes**
1. Shift the SS V-track (and the leaf) inward by at least the pillar projection, so a uniform ~3–4 in dark border strip shows in front of **all three** boots (`C2`, `C1`, `L`). The same correction is needed on the host.
2. Set the skirting truly flush with the plaster face: no top ledge, a sealed hairline top joint, and longer, regular offcut lengths with an even butt-joint rhythm.
3. Keep everything else locked as is.
