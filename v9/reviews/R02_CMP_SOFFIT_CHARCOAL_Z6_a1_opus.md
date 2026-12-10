# Blind Review — `R02_CMP_SOFFIT_CHARCOAL_Z6_a1` (Reviewer #1 — Claude Opus 5.5)

**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md`
**Inputs read (blind):** blueprint, rubric, host lock `approved/R02_Z6.png`, this candidate PNG. No other reviews, logs or attempts read.
**Tested variable:** inside canopy soffit, warm-ivory paint → plain-plastered smooth matte flat-charcoal paint (target `#2E3033`).

## 1. Reviewer Model & Calibration Confirmation
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated: `A03–A06 / A04_V_IN = 0`; mid-scale clean-but-soft REVISE `~76` (74–79); `liked_M01` without NB1 `~90–93`.
View class: tight `CMP_*` of a `Z6` inside run-back → out-of-crop AZ gates N/A; Cat 5 N/A; normalized to /100.

**Objective checks run:**
- Soffit sampled `#30302F` (near) / `#37393A` (far) vs target `#2E3033` → on target, neutral. Luminance st.dev. **0.55** (host ivory 5.0) → zero grain/strips, zero gradient.
- Host-lock drift vs `approved/R02_Z6.png` (mean abs RGB diff / % px >40): gate 6.8 / 0.4 %, walls 6.8 / 0 %, dado 5.3 / 0.1 %, pillars 8.5 / 1.5 %, floor 10.8 / 1.2 %, fascia 10.6 / 4.9 % (tone shift on taupe fascia + ivory edge band; geometry unchanged). Same canvas size.
- Close crop: pillar groove returns align with the wall grooves (no step).

## 2. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | Exactly 2 horizontal U-grooves carried across bays, pillars and return wall; no relief. |
| AZ-2 Gate truth | **PASS** | `G-F`: SS frame, horizontal teak planks, brushed SS mid-rail at the coping datum; no wall motif. Wicket out of crop. |
| AZ-3 Tap/props | **N/A (out of crop)** | Left `C1`-end tap is outside this inside crop; no props in frame. |
| AZ-4 Granite truth | **PASS** | `P04` aligned grid, light speckled grey, continuous black strips; micro-grain at/below `A04_V_IN` level, no loud paisley loops. |
| AZ-5 Structure & light count | **PASS** | Pillars, slab, fascia unchanged; 4 in-crop flush downlights at host positions (part of inside `1-3-1-2`). |
| AZ-6 Hard bans | **PASS** | Flat painted soffit, zero timber slats; no text, no terracotta. |
| AZ-7 Slope/drains | **N/A (out of crop)** | Inside view. |
| AZ-8 Inside truth | **PASS** | Continuous flush SS V-track; both grooves continue to the return wall; charcoal painted dado as host; zero inside fixtures/sconces; empty travel envelope. |
| AZ-9 Host-identity lock | **PASS** | Only the soffit colour changed (drift above). |

**§5 `Z6` criteria:** both groove returns ✔ · charcoal painted dado (host's locked inside base) ✔ · flush SS V-track ✔ · empty envelope, zero fixtures ✔ → **PASS**.

## 3. Concrete Visible Flaws (before scoring)
1. **WORST — Lighting contradiction:** strong tree-dapple sun patches on the floor while walls, dado and the newly dark soffit get no dapple and no bounce gradient. The flat charcoal soffit (st.dev 0.55) makes it worse: a sunlit courtyard under a uniformly black-flat ceiling. (Dapple inherited from host, but it is in frame.) → **Cat 1 −2** (dapple) and **Cat 1 −2** (flat soffit fill).
2. **Two dark greys fight overhead** — warm taupe-charcoal grooved fascia next to a neutral charcoal soffit; slightly discordant pairing at the canopy edge. → **Cat 6 −1**.
3. **Downlight legibility lost** — black trims on charcoal nearly disappear. → **Cat 6 −1**.
4. **Pillar-head / soffit junction undetailed** — no shadow reveal at pillar heads, no legible underside drip at the fascia edge. → **Cat 2 −1**.
5. **Teak planks carry loud printed cathedral grain** (laminate look). → **Cat 3 −2**.
6. **Heavy dark lid over the open transom** in bright daylight. → **Cat 7 −1**.

**Engine artifacts (separate, capped −4):** granite crumpled-foil micro-grain (Cat 4 −2); flat synthetic sky/foliage over-sharpening (Cat 1 −1). **Total −3.**

## 4. Real-World Built Precedent
Bangalore/Chennai contemporary independent-house compound portico: RCC cantilever canopy with charcoal exterior-emulsion painted soffit, recessed downlights, ivory plastered compound wall with datum grooves and dark splash dado, teak-tone sliding gate. Not showroom/CGI-capped.

## 5. Score
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & Believability | 20 | **15** | −2 dapple contradiction; −2 flat soffit fill (F1); −1 engine |
| 2 | Mason-Buildable Wall & Plaster | 20 | **19** | −1 undetailed pillar-head/soffit junction (F4) |
| 3 | Gate & Mechanics | 15 | **13** | −2 laminate-figure plank grain (F5) |
| 4 | Granite Pattern, Slope & Drainage | 15 | **13** | −2 engine micro-grain |
| 5 | Bench, Garden & Tap | — | **N/A (out of crop)** | — |
| 6 | Palette, Lighting & Sconce | 10 | **8** | −1 taupe vs charcoal discord (F2); −1 downlights vanish (F3) |
| 7 | Restraint, Proportion & Owner Pride | 10 | **9** | −1 heavy dark lid (F6) |
| | **Raw** | **90** | **77** | Engine total −3 (≤ −4 cap) |
| | **Normalized** | **100** | **86** | round(77/90×100) = 85.6 |

## Verdict
**APPROVE (Reviewer #1) — Real-House Buildable band, 86/100.** All applicable AZ gates and §5 `Z6` criteria PASS. Per rubric §1.2 this is not a final approval: it needs Gemini 4 Neon's blind review; the published score is the lower of the two.

**Worst visible flaw:** sun-dappled floor under a dead-flat, ungraded charcoal soffit, an inconsistent light story.
**Optional surgical polish:** soften or remove floor dapple (or carry it consistently onto walls); add a gentle bounce gradient on the soffit; consider a warm charcoal (closer to the taupe fascia) if the owner picks charcoal; give downlights a visible trim ring.
