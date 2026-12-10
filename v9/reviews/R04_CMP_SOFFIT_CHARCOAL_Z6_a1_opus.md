# Blind Review — `R04_CMP_SOFFIT_CHARCOAL_Z6_a1` (Reviewer #1 — Claude Opus 5.5)

**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md`
**Inputs read (blind):** blueprint, rubric, host lock `approved/R04_Z6.png`, this candidate PNG. No other reviews, logs or attempts read.
**Tested variable:** inside canopy soffit, dark-walnut paint → plain-plastered smooth matte flat-charcoal paint (target `#2E3033`).

## 1. Reviewer Model & Calibration Confirmation
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated: `A03–A06 / A04_V_IN = 0`; mid-scale clean-but-soft REVISE `~76` (74–79); `liked_M01` without NB1 `~90–93`.
View class: tight `CMP_*` of a `Z6` inside run-back → AZ gates for out-of-crop elements marked N/A; Cat 5 N/A; normalized to /100.

**Objective checks run (pixel sampling, not eyeballing only):**
- Soffit sampled `#333435` / `#313233` (target `#2E3033`, ΔE small, slightly lighter/neutral). Luminance st.dev. across soffit = **0.62** (host walnut 2.72) → zero grain, zero strips; but also zero light falloff.
- Host-lock drift vs `approved/R04_Z6.png` (mean abs RGB diff / % pixels >40): gate 5.2 / 1.6 %, walls 9.2 / 1.8 %, dado 7.9 / 1.0 %, pillars 8.7 / 0.8 %, fascia 4.0 / 0 %, floor 13.6 / 4.5 % (granite micro-grain re-synthesized; joint layout unchanged). Walls globally ~+7 brighter (`#DDCAB5` → `#E4D2BE`). Canvas 1670 px vs host 1671 px (1 px resample).

## 2. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | Only the 2 continuous inside datum grooves on bays + pillars; flat plaster, no relief. |
| AZ-2 Gate truth | **PASS** | `G-D` intact: SS frame, wide charcoal horizontal slats, teak proud crown band; no wall motif copied. Wicket out of crop (verified in parent). |
| AZ-3 Tap/props | **N/A (out of crop)** | No tap, no props in frame. |
| AZ-4 Granite truth | **PASS** | `P01` running half-bond, light speckled grey, continuous black strips; micro-grain at/below `A04_V_IN` level, no loud paisley loops → engine penalty only. |
| AZ-5 Structure & light count | **PASS** | Pillars, slab silhouette and fascia unchanged; the 4 in-crop flush downlights sit exactly at host positions (part of inside `1-3-1-2`). Proud/headroom unchanged from host. |
| AZ-6 Hard bans | **PASS** | Soffit is flat paint, zero timber slats; no text, no terracotta, no LED in grooves. |
| AZ-7 Slope/drains | **N/A (out of crop)** | Inside view. |
| AZ-8 Inside truth | **PASS** | Continuous flush SS V-track along wall base; both grooves continue across bays to the return wall; charcoal painted dado; zero fixtures/sconces on inside faces; travel envelope empty. |
| AZ-9 Host-identity lock | **PASS** | Only the soffit colour changed; walls, grooves, gate, fascia, floor, track positions/forms locked (drift figures above). |

**§5 `Z6` criteria:** both continuous groove returns ✔ · smooth charcoal painted dado ✔ · flush recessed SS V-track ✔ · 100 % empty `3–4 in` envelope, zero inside fixtures ✔ → **PASS**.

## 3. Concrete Visible Flaws (before scoring)
1. **WORST — Soffit is a dead-uniform digital fill** (lum. st.dev 0.62): no daylight falloff from open edge to slab back or around pillar heads, no roller/plaster tooth. Reads as a flat colour patch, not a painted RCC slab in sun. → **Cat 1 −2**.
2. **Downlight legibility lost** — black trims on charcoal soffit nearly vanish; the owner can barely see the 4 light points in the A/B. → **Cat 6 −1**.
3. **A/B contamination by global exposure lift** — walls/pillars ~+7 RGB brighter than host, so the comparison is not purely the soffit colour. → **Cat 6 −1**.
4. **Dark-on-dark canopy edge** — charcoal soffit now sits tight against the charcoal grooved fascia; only the thin ivory edge band separates them, weakening the 3-zone fascia read. → **Cat 6 −1**.
5. **Pillar-head / soffit junction undetailed** — ivory pillars dead-butt the charcoal soffit with no shadow reveal, and no underside drip groove is legible at the fascia edge. → **Cat 2 −1**.
6. **Dark lid over slender pillars** — in bright daylight the charcoal soffit presses down visually on the open transom. → **Cat 7 −1**.
7. **Gate crown planks** read as printed laminate figure; slight unevenness in lower slat seams. → **Cat 3 −2**.

**Engine artifacts (separate, capped −4):** granite crumpled-foil micro-grain (Cat 4 −2); flat synthetic daylight / slight foliage over-sharpening (Cat 1 −1). **Total −3.**

## 4. Real-World Built Precedent
Bangalore/Chennai contemporary independent-house compound portico: RCC cantilever canopy with a charcoal-grey exterior-emulsion painted soffit and recessed downlights over an ivory-plastered compound wall with charcoal splash dado (common on Whitefield / ECR-OMR gated-villa streets). Not showroom/CGI-capped.

## 5. Score
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & Believability | 20 | **17** | −2 flat soffit fill (F1); −1 engine (flat daylight) |
| 2 | Mason-Buildable Wall & Plaster | 20 | **19** | −1 undetailed pillar-head/soffit junction, no visible drip (F5) |
| 3 | Gate & Mechanics | 15 | **13** | −2 laminate-figure crown, uneven slat seams (F7) |
| 4 | Granite Pattern, Slope & Drainage | 15 | **13** | −2 engine micro-grain |
| 5 | Bench, Garden & Tap | — | **N/A (out of crop)** | — |
| 6 | Palette, Lighting & Sconce | 10 | **7** | −1 downlights vanish (F2); −1 exposure lift (F3); −1 dark-on-dark fascia (F4) |
| 7 | Restraint, Proportion & Owner Pride | 10 | **9** | −1 heavy dark lid (F6) |
| | **Raw** | **90** | **78** | Engine total −3 (≤ −4 cap) |
| | **Normalized** | **100** | **87** | round(78/90×100) = 86.7 |

## Verdict
**APPROVE (Reviewer #1) — Real-House Buildable band, 87/100.** All applicable AZ gates and §5 `Z6` criteria PASS. Per rubric §1.2 this is not a final approval: it needs Gemini 4 Neon's blind review; the published score is the lower of the two.

**Worst visible flaw:** dead-flat charcoal soffit fill with no daylight gradient, which also swallows the 4 downlights.
**Optional surgical polish (not required to pass):** add gentle light falloff toward the slab back and around pillar heads; lift soffit very slightly toward `#2E3033` with a faint blue-grey cast; give downlights a thin brushed or white trim ring so they read; keep wall exposure identical to host.
