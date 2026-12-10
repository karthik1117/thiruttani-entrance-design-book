# Blind Review — `R04_CMP_GATE_TEAK_Z2_a1` (Reviewer #1: Claude Opus 5.5)

**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md`
**Host lock:** `approved/R04_Z2.png` · **Single A/B variable:** `G-D` (charcoal lower slats + teak crown) → `G-F` (full horizontal teak planks + brushed SS coping-datum mid-rail + 2-plank proud crown)
**Blind inputs used:** rubric, blueprint, host PNG, candidate PNG only.

## 1. Calibration confirmation
`A03/A05/A06/A04_V2/A04_V_IN = 0` · mid-scale REVISE `74–79` · `liked_M01` w/o NB1 ≈ `90–93` Gold. Scored against these anchors.

**Host-lock check (pixel diff, identical 1536×1024):** change confined to the gate bay (right 2/8 columns, rows 3–4: mean Δ 46–59). The `L–C1` ashlar, `C1–C2` greige bay, pillar collar grooves, sconces, fascia, walnut soffit and 3 downlights all hold at Δ 3–10. Paving and skirting Δ 8–12 (texture regeneration, layout identical). Single-variable discipline holds.

## 2. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | **PASS** | `L–C1`: flush single-tone staggered ashlar V-grooves (1 move). `C1–C2`: greige field in a flat ivory border (1 move). Pillars: triple collar grooves. All unchanged from host. |
| AZ-2 | **PASS** (wicket N/A, out of crop) | Matches `G-F`: brushed SS top and bottom rails, horizontal teak planks, SS mid-rail at the coping datum with 2 planks above forming the proud crown. Plain continuous planks, no stagger, so the ashlar pattern is not copied. Bottom rail unbroken. |
| AZ-3 | **N/A (out of crop)** | No tap or pad in frame; no props. |
| AZ-4 | **PASS** (engine-capped) | `P01` running bond with black strips and the SS crest slot drain laid in a course joint, unchanged from host. Loop texture on paving and skirting is louder at 2× zoom than in the host but still reads as speckled grey at normal distance → engine deduction, not auto-zero. |
| AZ-5 | **PASS** | Pillar positions and canopy unchanged; 3 downlights at host positions. Gate top ≈ 53 px above coping at ≈ 59 px/ft (6 ft coping height ≈ 352 px) → **≈ 10.8 in proud** (within `10–14 in`). Clear gap to slab underside ≈ 27 in (≥ 9 in). |
| AZ-6 | **PASS** | No text; walnut soffit is flat paint (no slats); no terracotta walls. |
| AZ-7 | **N/A (partial crop)** | The ramp is not in frame; the crest slot drain shown is flush. |
| AZ-8 | **N/A (outside view)** | — |
| AZ-9 | **PASS** | Only the gate type and finish changed; every other host element is locked 1:1. |

**§5 `Z2`:** distinct second-bay panel layout ✔ · Series B `15 in` dark granite base ✔ · kerb-free open apron ✔ · full-module closures at the crest drain (drain sits on a course joint, no slivers) ✔ · zero wall pattern on the gate ✔ → **PASS**.

## 3. Concrete visible flaws (before scoring)
1. **WORST: the full-height teak renders as a saturated orange-tan** (median ≈ `#A14D16`, ~86 % saturation). That is brighter and more orange than the host's own teak crown (`#8F4615`) and far from the walnut soffit. Over a full 15 ft leaf it dominates the bay and fights the ivory/greige restraint, reading as orange veneer rather than oiled teak (the owner has banned orange in the palette). → **Cat 6 −3, Cat 7 −1**
2. **The SS mid-rail sits on the coping underside line**, about 1 in below the coping top, so it reads near the datum rather than strictly on it. → **Cat 3 −1**
3. **The `L–C1` ashlar coursing ends in slivers at both ends** (≈ ¼-block pieces against `L` and `C1`). A mason would balance the bond to ≥ ½-block ends. Carried over from the host. → **Cat 2 −1**
4. **The gate is the only element in frame with a glossy, hyper-figured surface**, which makes it read slightly catalogue-like against the matte walls. → **Cat 7 −1**
5. **Over-saturated stock foliage and sky, with flat midday light.** → **Cat 1 −1**

**Engine artifacts (capped −4):** E1 the granite skirting and paving show more coherent squiggle/glyph loops than the host (Cat 4 −3) · E2 repeated cathedral-figure wood grain across planks (Cat 1 −1). **Total −4 (at cap).**

## 4. Real-world precedent
Chennai (ECR / Adyar) and Bangalore contemporary independent-house gates with a brushed SS frame and teak-finish aluminium/WPC planks, sometimes with an SS transom line at wall height, set between plastered pillars with a granite skirting base. A common built type → no showroom cap.

## 5. Score (tight `CMP_*`, normalized)
| # | Category | Max | Earned | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism | 20 | 18 | E2 −1, stock light/foliage −1 |
| 2 | Wall & plaster | 20 | 19 | ashlar end slivers −1 |
| 3 | Gate & mechanics (partial) | 15 | 14 | mid-rail slightly low −1 |
| 4 | Granite, closures & drain | 15 | 12 | E1 −3 |
| 5 | Bench / garden / tap | — | N/A | out of crop |
| 6 | Palette & lighting | 10 | 7 | saturated orange teak −3 |
| 7 | Restraint & owner pride | 10 | 8 | orange dominance −1, glossy catalogue read −1 |
| | **Raw** | **90** | **78** | engine −4 (capped) |
| | **Normalized** | **100** | **87** | round(78/90×100) |

## Verdict
**APPROVE-ELIGIBLE: Reviewer #1 score 87/100, all applicable AZ and §5 gates PASS.** A single review cannot issue `APPROVE` (§1.2). The final tier is set by the lower of the two blind scores; 87 falls in the Real-House Buildable band.

**Fix if an a2 is run:** desaturate the teak to a mid-brown oiled teak matching the host crown (≈ `#8F4615` or darker), use a matte, less-figured grain, and lift the SS mid-rail to sit flush with the coping top line.
