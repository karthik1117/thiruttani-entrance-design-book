# Blind Review — `R05_CMP_SOFFIT_CHARCOAL_IN_a1` (Reviewer #1 — Claude Opus 5.5)

**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md`
**Inputs read (blind):** blueprint, rubric, host lock `approved/R05_V_IN.png`, this candidate PNG. No other reviews, logs or attempts read.
**Tested variable:** inside canopy soffit, host light paint → plain-plastered smooth matte flat-charcoal paint (target `#2E3033`).

## 1. Reviewer Model & Calibration Confirmation
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated: `A03–A06 / A04_V_IN = 0`; mid-scale clean-but-soft REVISE `~76` (74–79); `liked_M01` without NB1 `~90–93`.
View class: wide inside `CMP_*` on a `V_IN` host. No bench, garden or tap exists inside the courtyard, so Cat 5 = N/A; normalized to /100.

**Objective checks run:**
- Soffit sampled `#232322`–`#272726` (target `#2E3033`) → **about 10 L-units darker than target and missing the faint blue-grey cast**; reads near-black.
- Host soffit measured `~#A8875C`–`#937751` (a warm light-tan paint, not pure ivory); the change is a full value swap, as intended.
- Host-lock drift vs `approved/R05_V_IN.png` (mean abs RGB diff / % px >40): gate 8.5 / 0.9 %, right bays 7.8 / 0.2 %, dado 1.9 / 0 %, left wall 7.5 / 0.1 %, fascia 6.6 / 1.4 %, floor 10.3 / 1.4 %, sky/trees 14.6 / 8.7 % (foliage re-synthesized). Walls ~+8 brighter (`#E1CCB2` → `#E9D4B8`). Same canvas.
- Downlights: 7 at host positions (x ≈ 197 | 488, 637, 780 | 1205 | 1455, 1585) = **`1-3-1-2`** ✔.

## 2. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | Inside: only 2 continuous datum grooves on `C1–C2`/`L–C1` bays and return wall; stub/temporary-side inside faces plain ivory. |
| AZ-2 Gate truth | **PASS** | `G-C` vertical teak slats in SS frame, wicket at left end inside, 3 hinges on its hinge stile, long pull and lock, continuous rails, no floor post. |
| AZ-3 Tap/props | **PASS** | No tap or props inside (correct). |
| AZ-4 Granite truth | **PASS** | `P04` aligned grid, light speckled grey, continuous black strips + perimeter band at the dado; micro-grain at/below `A04_V_IN`, no loud paisley. |
| AZ-5 Structure & light count | **PASS** | 4 pillars + slab unchanged; inside `1-3-1-2` = 7 flush downlights ✔; gate proud ≈ 11–13 in, headroom well above 9 in (unchanged). |
| AZ-6 Hard bans | **PASS** | Flat painted soffit, zero slats; no text/plaques inside; no terracotta. |
| AZ-7 Slope/drains | **N/A** | Inside view. |
| AZ-8 Inside truth | **PASS** | Flush SS floor V-track line along `C2–C1–L` base; grooves continue to return wall; charcoal painted dado; zero inside fixtures/sconces; envelope clear. |
| AZ-9 Host-identity lock | **PASS** | Only soffit colour changed (drift above). |

§5 view-specific criteria apply only to `Z1–Z8`; not applicable to this wide `V_IN`-host CMP.

## 3. Concrete Visible Flaws (before scoring)
1. **WORST — Off-spec near-black soffit** (`#232322` vs `#2E3033`): at normal viewing distance the soffit band reads as a shadow void under the slab rather than a painted plaster surface. → **Cat 1 −3** (with F2) and **Cat 6 −1** (value/hue off target).
2. **Dead-flat fill, no daylight falloff** along the 15 m soffit run. → included in Cat 1 −3 above.
3. **Canopy reads as one heavy black lid** — near-black soffit + charcoal grooved fascia; only the thin ivory edge band keeps the 3-zone fascia legible. → **Cat 7 −1**.
4. **Downlights nearly invisible** — black trims on near-black paint. → **Cat 6 −1**.
5. **A/B contamination** — walls ~+8 RGB brighter than host. → **Cat 6 −1**.
6. **Pillar heads butt the soffit with no reveal / no visible underside drip.** → **Cat 2 −1**.
7. **Gate slats show slight width irregularity and streaky grain** near centre. → **Cat 3 −1**.

**Engine artifacts (separate, capped −4):** granite micro-grain (Cat 4 −2); flat synthetic daylight / foliage over-sharpening (Cat 1 −1). **Total −3.**

## 4. Real-World Built Precedent
Bangalore/Chennai contemporary independent-house compound portico seen from inside: RCC cantilever canopy with charcoal exterior-emulsion painted soffit and a recessed downlight run over an ivory compound wall with datum grooves and charcoal dado. Not showroom/CGI-capped.

## 5. Score
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & Believability | 20 | **16** | −3 near-black void read + flat fill (F1, F2); −1 engine |
| 2 | Mason-Buildable Wall & Plaster | 20 | **19** | −1 pillar-head/soffit junction (F6) |
| 3 | Gate & Mechanics | 15 | **14** | −1 slat irregularity (F7) |
| 4 | Granite Pattern, Slope & Drainage | 15 | **13** | −2 engine micro-grain |
| 5 | Bench, Garden & Tap | — | **N/A (not present inside)** | — |
| 6 | Palette, Lighting & Sconce | 10 | **7** | −1 off-target value (F1); −1 downlights vanish (F4); −1 exposure lift (F5) |
| 7 | Restraint, Proportion & Owner Pride | 10 | **9** | −1 heavy black lid (F3) |
| | **Raw** | **90** | **78** | Engine total −3 (≤ −4 cap) |
| | **Normalized** | **100** | **87** | round(78/90×100) = 86.7 |

## Verdict
**APPROVE (Reviewer #1) — Real-House Buildable band, 87/100.** All applicable AZ gates PASS. Per rubric §1.2 this is not a final approval: it needs Gemini 4 Neon's blind review; the published score is the lower of the two.

**Worst visible flaw:** soffit rendered darker than spec (`#232322`), so it reads as a shadow void, not charcoal-painted plaster.
**Optional surgical polish:** lift soffit to `#2E3033` with its blue-grey cast; add a soft daylight gradient; give downlights a visible trim ring; match host wall exposure exactly.
