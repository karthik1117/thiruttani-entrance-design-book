# Blind Review — `R03_V1_a3` (G1 Black & Teak · P01 Classic Brick · G-B · Series A · Right tap · NB4 Pillar R `GOVINDAM`)

**Reviewer:** Independent Blind Reviewer #1, Claude Opus 5.5 (`claude-opus-5-5`), 7 Dec 2026
**Inputs used:** the render PNG, `V9_CONSENSUS_BLUEPRINT.md`, `V9_RUBRIC_100.md`, `refs/bases/CLEAN_V8_FRONT.png`, `refs/parking_6_patterns_owner.png`, `refs/exact_2x3_granite_close.png`, `V8_AMBITIOUS/approved/A04_V_IN.png`. I read no generator notes, attempt history or other reviews.

## 1. Calibration confirmation
- A03 / A05 / A06 / A04_V2 = **0**. Mid-scale clean-but-flawed = **78–83 REVISE**. `liked_M01` without NB1 = **~91–93**. AZ-4 grain calibration is against `A04_V_IN`.
- Scale used for the measurements below: front-wall coping (y≈297) to paving (y≈548) is about 251 px for `~6.0 ft`, so about **3.5 px per inch**.

## 2. Automatic-zero gates
| Gate | Result | Visual evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | L–C1 has one move: spaced vertical U-flutes at about 200 mm pitch, no moiré. C1–C2 has one move: V-scored offset rectangles. However, there are **5 rectangles where the spec allows at most 3** (deducted in Cat 2). The pillars have a single recessed charcoal reveal. The stub is plain. |
| AZ-2 Gate truth | **PASS** | The gate is G-B: matte-black frame with full-height horizontal teak planks. The wicket is nested at the right end. The top plank band and the black bottom rail are continuous over and under the wicket. Long pull and lock. No floor post. Only about 2 hinges are legible on the right stile; the third is lost (deducted in Cat 3). |
| AZ-3 Tap / props | **FAIL** | The wash pad below the right-stub tap is a **raised dark slab with a visible 2–3 in edge and bevel** standing proud of the paving. It is not a flush module. It is also narrower than one 2×3 module and does not sit on the paving joint grid. The tap spout is about 22 in, which is acceptable. |
| AZ-4 Granite pattern | **PASS (penalised)** | P01 running half-bond, long edge parallel to the road, black strips and a perimeter band, a flush SS channel at the road. The grain is squiggle micro-texture about as loud as `A04_V_IN`. No grass in the paving. |
| AZ-5 Structure / height / lights | **FAIL** | **The built structure has been redrawn.** Compared with the base at the same camera position (the tower is pixel-stable), the pillars are about 40% thicker and moved: L ≈345→272, C1 ≈665→612, C2 ≈890→822, R ≈1270→1330 px. That widens the C2–R gate opening by about a third. The canopy's right overhang is roughly halved, and the house volume behind is re-cropped. **The gate is only about 3–4 in proud of coping** (gate top y≈286 vs coping y≈297), against a 10–14 in requirement. The downlights read as 2-1-3-1, with the last one tight over Pillar R. |
| AZ-6 Bans / text | **FAIL (moderate confidence)** | The raised pad carries an **engraved band of garbled pseudo-lettering** (illegible glyph strings at 4× zoom). That counts as invented text inside the render. `GOVINDAM` on the NB4 tablet is spelled correctly and crisp. No NB1. The fascia is black grooved and the soffit is flat charcoal. The temporary wall is plain. |
| AZ-7 Slope / drains | N/A (applies to V5 / PO) | For reference: a flush SS channel at the road and an SS slot along the gate line. |
| AZ-8 Inside courtyard | N/A | — |
| AZ-9 Host lock | N/A (Block A hero) | — |

## 3. Visible physical flaws, listed before scoring
1. **Worst flaw: the pillars and canopy are re-proportioned and moved, so the locked built structure is not respected.** A homeowner would immediately see that their own pillars are not in this picture. This is an AZ-5 fail. Had AZ-5 passed, it would cost −4 in Cat 7 and −2 in Cat 1.
2. **The gate is barely proud of the coping (about 3–4 in vs 10–14 in).** The "raise the gate proud" fix the owner asked for is lost. (−2, Cat 3)
3. **The wash pad is a raised, bevelled slab with garbled engraving.** It reads as a doormat or plinth, not a flush flamed module aligned to the joints. (AZ-3 / AZ-6 fail; −3, Cat 5)
4. **C1–C2 has 5 scored rectangles where the spec allows at most 3.** That bay is busier than the calm G1 intent. (−2, Cat 2)
5. **The garden is a tall ivory plastered raised planter** (about 2 ft at the front) extending forward of Pillar L toward the road, not a compact 12–16 in kerb. The bench covers about 95% of L–C1 against the 75–80% spec. (−1 and −1, Cat 5)
6. **The granite grain is squiggle-textured, and the light is evenly lit and clean like a showroom.** (−2, Cat 4; −3, Cat 1)
7. **Only 2 of the 3 wicket hinges are legible, and the right stub has no outside sconce.** The only right-side sconce sits on the temporary wall return. (−1, Cat 3; −1, Cat 6)

## 4. Real-world precedent
Not applicable: the score is below 90.

## 5. Score
| # | Category | Max | Earned if AZ failures were cleared (informational only) |
|---|---|---:|---:|
| 1 | Photorealism & believability | 20 | 14 |
| 2 | Mason-buildable wall & plaster | 20 | 16 |
| 3 | Gate & mechanics | 15 | 11 |
| 4 | 2×3 granite, slope & drainage | 15 | 12 |
| 5 | Bench, garden, tap | 10 | 5 |
| 6 | Palette, lighting, sconces | 10 | 8 |
| 7 | Restraint & owner pride | 10 | 5 |
| | **Craft read** | 100 | **71** |
| | **PUBLISHED SCORE (AZ-3, AZ-5, AZ-6 FAIL)** | | **0 / 100** |

**Verdict: REJECT.** This is attempt a3, so under §1.6 it is archived to `not_passed/` with this reason.

**Fixes for any re-run:**
1. Keep the base pillars and canopy exactly as built: prompt for a single-shot edit that preserves the structure, not a redraw.
2. Raise the gate top so it is 10–14 in above coping.
3. Make the pad one flush 2×3 flamed module set in the joint grid, with no lip and no engraving.
4. Reduce C1–C2 to at most 3 broad rectangles.
5. Lower the planter to a 12–16 in kerb set left of L, and trim the bench to 75–80%.
6. Add the stub sconce.

The G-B gate itself (matte black, horizontal teak, continuous rails) is the strongest of the three in this batch and is worth keeping.
