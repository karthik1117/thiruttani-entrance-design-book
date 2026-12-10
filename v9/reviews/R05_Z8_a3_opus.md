# Blind Review — `R05_Z8_a3` (Z8 · Full-Leaf Gate Elevation) — Claude Opus 5.5

**Reviewer:** Independent Blind Reviewer #1 — Claude Opus 5.5 (`claude-opus-5-5`)
**Date:** 8 Dec 2026
**Files opened:** `V9_RUBRIC_100.md` (Rev 3), `V9_CONSENSUS_BLUEPRINT.md` (Rev 2), `CLEAN_V8_FRONT.png`, `CLEAN_V8_APPROACH.png`, `parking_6_patterns_owner.png`, `A04_V_IN.png` (grain anchor), and this render only. No other reviews, logs or attempts were opened.

## 1. Calibration confirmation
- A03 / A04 / A05 / A06 V8 renders = **0**. `A04_V_IN.png` is the grain anchor.
- Mid-scale REVISE band = **74–79** (the rubric's example scores 76).
- `liked_M01` without NB1 = **~90–93** (taken from the rubric's description).

## 2. Automatic-Zero gates

| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | PASS | The visible C1–C2 edge shows a smooth ivory field and the charcoal vertical strip beside C2. The right stub is plain ivory. Pillars are plain ivory with charcoal boots. |
| **AZ-2 Gate truth** | **FAIL** | At 6× zoom, **both the top and bottom brushed-SS structural rails have a full-height vertical butt joint at the wicket seam (x≈1165 px)**. The wicket is drawn as a separate mitred door frame with its own top and bottom rail segments, and there is no horizontal seam between the wicket infill and a continuous rail. That makes the bottom rail under the wicket **cut**, not continuous. This is an explicit AZ-2 trigger ("broken/cut continuous bottom structural rail under wicket"). The design also contradicts itself: the hinges sit on the inner edge of the right stile, which implies the stile belongs to the main leaf, while the split rails imply the wicket includes rail segments. |
| AZ-3 Tap / props | N/A (out of crop) | — |
| AZ-4 Granite & pattern | PASS (engine penalty applies) | P04 aligned grid with black strips, light grey. Foil-like micro-grain about as strong as `A04_V_IN`. |
| AZ-5 Height / structure | PASS (deduct band) | Pillars C2 and R and 3 downlights over C2–R match the base layout. The gate top is ≈48 px above the left coping, on a wall of ≈414 px for ≈6.0 ft (≈69 px/ft). That puts **proud ≈8.4 in**, inside the 8–9.9 in deduction band. Headroom under the slab is ≈19 in. |
| AZ-6 Bans / text | PASS | No text. Plain soffit. |
| AZ-7 Outside slope | N/A (not a V5/PO view) | — |
| AZ-8 Inside truth | N/A (out of crop) | — |
| AZ-9 Host lock | N/A (Block C) | — |

**Result: AZ-2 FAIL → TOTAL = 0/100.**

## 3. Concrete visible flaws (listed before scoring)
1. **WORST: the top and bottom structural rails are cut at the wicket seam.** Each has a vertical joint through its full rail height, and the wicket is framed as an independent door. That breaks the continuous-rail mechanics the fabricator elevation exists to show, and triggers AZ-2. (Cat 3, −5 if scored)
2. **The proportions cannot be scaled.** Using the 48 in pull (≈269 px, so ≈69 px/ft) as the scale, the leaf reads **≈19 ft × 6.6 ft (2.9 : 1)** against the specified **~15 ft × 7.0–7.1 ft (≈2.1 : 1)**. The wicket reads **≈4.7 ft wide** against **~3.0 ft**. A fabricator cannot work from this elevation. (Cat 3, −2; Cat 7, −2)
3. **The proud reveal is ≈8.4 in.** The target is 10–14 in, so this falls in the rubric's deduction band. (Cat 3, −2)
4. **The level floor track is not legible.** Only a thin dark joint line shows under the bottom rail; there is no readable flush SS track or guide. This fails a §5 item. (Cat 3, −1)
5. **The walking strip is aligned but too wide and too dark.** It runs from the wicket seam to the hinge stile, which is correct. But it measures ≈4 ft, against the ~3 ft spec, because the wicket itself is oversized. It is also drawn as dark speckled stone with no transverse bush-hammer grooves. (Cat 4, −2)
6. **Engine artifacts (capped):** foil/flake granite micro-grain (Cat 4, −2) and flat synthetic daylight (Cat 1, −1). Total −3, within the cap.

**Done well:** a clean straight-on unobstructed elevation, correct G-C vertical teak slats in a brushed SS frame with a crisp, even pitch and dark backing, a slim wicket seam, **3 hinges on the right stile**, a ≈48 in pull, a mortise cylinder plate, and the wicket closed.

## 4. Real-world precedent type
The type is a fabricated SS 304-framed WPC/aluminium vertical-slat sliding gate with a nested pedestrian wicket, of the kind common on new Chennai and Bangalore independent villas. The finishes are believable. The rail-splitting and proportions are not shop-drawing-true.

## 5. §5 Z8 pass criteria

| Criterion | Result |
|---|---|
| Clean unobstructed straight-on elevation, wicket closed | PASS |
| Full ~15 ft leaf, exact G-C geometry | **FAIL**: the leaf reads ≈19 ft × 6.6 ft and the wicket ≈4.7 ft |
| Slat pitch | PASS |
| Slim wicket seam | PASS |
| 3 hinges on moving right stile | PASS |
| **Unbroken top / bottom rails** | **FAIL**: both are cut at the seam |
| 48 in pull + mortise lock | PASS |
| Level floor track | **FAIL**: not legible |
| P04 grid + coarse strip aligned to wicket | PASS on alignment; width and texture are penalised |

## 6. Score

| # | Category | Max | Earned |
|---|---|---:|---|
| — | **AZ-2 FAIL** | 100 | **0** |

Category scores are not computed because an AZ gate failed. For diagnosis only, and not to be published: without the AZ fail this render would land around 77–80, and it would still fail §5.

**Published (this reviewer): 0 / 100 — REJECT (AZ-2).** This is attempt **a3**, so §1.6 applies: once the second review agrees, it should be archived to `not_passed/` with this failure reason, and it should not be re-run.

### Fix notes for a future Z8 (if the slot is reopened)
1. Run the **top and bottom SS rails continuously across the full leaf, with no joint at the wicket**. Nest the wicket infill between them, with a horizontal hairline seam above an eased step-over bottom rail and a slim vertical seam on the latch side.
2. Lock the proportions to **~15 ft × 7.0–7.1 ft** with a **~3.0 ft wicket**, scaled from the 48 in pull, and make the gate **10–14 in proud** of the coping.
3. Show a **flush, level SS floor track and guide line** under the bottom rail.
4. Draw the walking strip at **~914 mm**, lighter bush-hammered grey with transverse grooves, flanked by black strips.
