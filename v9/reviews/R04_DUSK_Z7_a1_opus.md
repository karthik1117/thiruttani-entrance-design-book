# Blind Review — `R04_DUSK_Z7_a1` (Reviewer #1: Claude Opus 5.5)

- **Candidate:** `attempts/R04_DUSK_Z7_a1.png` (1672×941)
- **Host lock:** `approved/R04_Z7.png` (1672×941; same size, same frame)
- **Brief tested:** warm 3000K blue-hour dusk from ONLY the existing 4 soffit downlights + pillar sconce; zero fascia/drip-groove LED strips.
- **Inputs read (blind):** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host PNG, candidate PNG only.

## 1. Reviewer model & calibration
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated from the Rubric §2 table: gimmick anchors = 0; mid-scale flawed = 76 REVISE; `liked_M01` without NB1 ≈ 90–93. Anchor images were not opened (blind input limit).

## 2. Host 1:1 geometry check
These match the host exactly: the 3-zone fascia (ivory band / horizontally grooved charcoal centre / ivory band + drip); the flat walnut rolled-paint soffit; 4 recessed downlights; the C1 pillar with triple collar grooves and a matte-black cylinder up/down sconce; the C1–C2 greige field inside its ivory flat border; the G-D gate (SS top cap, teak crown in the proud zone, wide charcoal slats); the background concrete tower and trees. **One background drift:** two small warm linear light slivers now appear inside the bare-concrete neighbour tower (≈ x 355–420, y 505). In the host that opening is dark.

## 3. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | C1–C2 is one flat border + two-tone field; the pillar has a single collar-groove move; no relief. |
| AZ-2 Gate motifs/mechanics | **PASS** (in-crop) | G-D as assigned: teak crown confined to the proud zone over charcoal slats, SS cap, no wall motif. Wicket and hinges out of crop. |
| AZ-3 Tap/props | N/A (out of crop) | |
| AZ-4 Granite | N/A (out of crop) | No paving in frame. |
| AZ-5 Structure, height & light count | **PASS** | 4 downlights + 1 sconce = host. Gate proud ≈ 123 px and soffit air gap ≈ 180 px. At C1 width ≈ 158 px (taking ≈ 14 in), that is **≈ 11 in proud** (target 10–14) and **≈ 16 in headroom** (≥ 9 in target), both unchanged from the host. |
| AZ-6 Owner bans & text | **PASS** | **No fascia or drip-groove LED strip:** the grooved fascia centre stays dark and the ivory bands carry only cool ambient. The soffit is flat paint with no slats. Checked at 3× zoom: the collar grooves show only faint sconce-grazed edge highlights (the host shows the same edges in daylight), not LED. No NB1, no text. |
| AZ-7/AZ-8 | N/A | |
| AZ-9 Host-identity lock | N/A (Block C) — checked: **PASS** apart from the background-light note | |

## 4. §5 `Z7` pass criteria
| Criterion | Result |
|---|---|
| 3-zone grooved fascia + underside drip | **PASS** (legible, cooler; see flaw 4) |
| Flat plain-plastered rolled-paint soffit, zero wood strips | **PASS** |
| Nearest cast-in downlights | **PASS** (4, recessed, warm) |
| Gate proud-top within 8–18 in | **PASS** (≈ 11 in) |
| Clear air gap ≥ 8 in under the slab | **PASS** (≈ 16 in) |

## 5. Concrete visible flaws (before scoring)
1. **WORST: three hard hot-spots on the SS gate top cap.** They sit directly under the 3 right-hand downlights and read like small lamps set into the cap. On a vertical brushed face seen from below they are too hot and too point-like for a downlight graze. → **Cat 3 −1, Cat 6 −1**
2. **Invented background light sources.** Two warm linear slivers inside the neighbour's bare-concrete tower are not in the host and are not a sanctioned source. → **Cat 1 −1**
3. **Soffit halo rings.** Soft glowing rings on the walnut soffit around each recessed downlight; real recessed downlights don't light their own ceiling like this, so it is a render tell. → **Cat 1 −1**
4. **Fascia palette drift.** The warm-ivory fascia and coping turn cool grey-blue (≈ RGB 161/164/175). That is physically defensible for an unlit face, but it loses the house palette and muddies the grooved centre band. → **Cat 2 −1**
5. **Crown reads display-lit.** The crown scallops plus the cap hot-spots make the teak crown look slightly lit for display. → **Cat 7 −1**
6. **Engine artifact** (separate, capped): wavy, "liquid" over-saturated teak figure under the warm light, and a flat cobalt sky. → **Cat 1 −1**. Engine total −1 (cap −4).

## 6. Real-world precedent
A Bangalore/Chennai modern villa entrance portico: a grooved fascia, a flat painted soffit with recessed warm downlights, a black cylinder up/down pillar sconce, and an SS + teak sliding gate standing proud of the compound-wall coping. It is a common built type at dusk, so the ≤78 cap does not apply.

## 7. Score (Z7 close-up: Cat 4, Cat 5 N/A)
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | 17 | −1 invented neighbour lights; −1 soffit halos (real); −1 teak/sky (engine) |
| 2 | Wall, fascia & plaster crispness | 20 | 19 | −1 cool-grey fascia muddies the grooved band |
| 3 | Gate & mechanics | 15 | 14 | −1 SS cap point hot-spots |
| 4 | Granite pattern | — | N/A | out of crop |
| 5 | Bench / garden / tap | — | N/A | out of crop |
| 6 | Palette, lighting & sconce discipline | 10 | 8 | −1 cap hot-spots; −1 soffit halo rings |
| 7 | Restraint & owner pride | 10 | 9 | −1 crown slightly display-lit |
| | **Raw** | **75** | **67** | Engine total −1 (cap −4) |
| | **Normalized** | | **89 / 100** | round(67/75×100) = 89.3 → 89 |

## 8. Verdict
**APPROVE (Gold Tier eligible): Reviewer #1 score 89/100.** All applicable AZ gates and §5 criteria pass. There is no fascia or drip-groove LED, the light count is exact, and the proud/headroom matches the host. Under Rubric §1.2 this cannot finalise alone: the published score is the lower of the two blind scores.

**Worst visible flaw:** the three point hot-spots on the SS gate top cap under the downlights. They read like lamps set into the cap rather than a soft downlight graze.

**Optional polish:** turn the cap hits into a soft, brushed-metal sheen; remove the invented lights in the neighbour tower; drop the soffit halo rings.
