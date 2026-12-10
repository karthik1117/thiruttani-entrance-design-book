# Blind Review — `R05_CMP_SOFFIT_WALNUT_IN_a1` (Reviewer #1 — Claude Opus 5.5)

**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md`
**Inputs read (blind):** blueprint, rubric, host lock `approved/R05_V_IN.png`, this candidate PNG. No other reviews, logs or attempts read.
**Tested variable:** inside canopy soffit, host light paint → 100 % smooth plain-plastered muted matte dark-walnut paint (target `#463122`).

## 1. Reviewer Model & Calibration Confirmation
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated: `A03–A06 / A04_V_IN = 0`; mid-scale clean-but-soft REVISE `~76` (74–79); `liked_M01` without NB1 `~90–93`.
View class: wide inside `CMP_*` on a `V_IN` host. No bench, garden or tap exists inside the courtyard, so Cat 5 = N/A; normalized to /100.

**Objective checks run:**
- Soffit sampled `#442E1A`–`#46331D` (near) and `#452F1C` (far) vs target `#463122` → **on target**. Enlarged 2× crop confirms a flat matte brown plane: zero planks, zero grain, zero strips.
- Note: at full-frame preview scale the thin foreshortened soffit band is easy to misread as lighter; the enlarged crop and pixel samples are authoritative.
- Host-lock drift vs `approved/R05_V_IN.png` (mean abs RGB diff / % px >40): gate 5.8 / 0 %, right bays 4.5 / 0 %, dado 2.4 / 0 %, left wall 4.1 / 0 %, fascia 6.4 / 0.7 %, floor 13.0 / 1.6 % (granite micro-grain re-synthesized), sky/trees 11.8 / 4.9 %. Walls ~+5 brighter. Same canvas.
- Downlights: 7 at host positions = **`1-3-1-2`** ✔.

## 2. Automatic-Zero Gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | Inside: only 2 continuous datum grooves on bays + return wall; stub/temporary-side inside faces plain ivory. |
| AZ-2 Gate truth | **PASS** | `G-C` vertical teak slats in SS frame; wicket left end inside, 3 hinges, pull + lock, continuous rails, no floor post. |
| AZ-3 Tap/props | **PASS** | None inside (correct). |
| AZ-4 Granite truth | **PASS** | `P04` aligned grid, light speckled grey, continuous black strips + perimeter band; micro-grain at/below `A04_V_IN`, no loud paisley. |
| AZ-5 Structure & light count | **PASS** | Pillars + slab unchanged; inside `1-3-1-2` = 7 ✔; proud ≈ 11–13 in, headroom well above 9 in (unchanged). |
| AZ-6 Hard bans | **PASS** | Walnut is paint, not timber: zero slats/grain; no text, no terracotta. |
| AZ-7 Slope/drains | **N/A** | Inside view. |
| AZ-8 Inside truth | **PASS** | Flush SS V-track along base; grooves continue to return wall; charcoal painted dado; zero inside fixtures/sconces; envelope clear. |
| AZ-9 Host-identity lock | **PASS** | Only soffit colour changed; lowest drift of the R05 pair. |

§5 view-specific criteria apply only to `Z1–Z8`; not applicable to this wide `V_IN`-host CMP.

## 3. Concrete Visible Flaws (before scoring)
1. **WORST — The tested variable is barely legible at this distance:** in the wide `V_IN` frame the soffit is a thin foreshortened band (~30–55 px tall), so the walnut-vs-ivory/charcoal decision rests on a sliver. The owner may need a `Z7`-style upward view to judge it. → **Cat 7 −1**.
2. **Flat fill with no daylight falloff** along the soffit run (no bounce gradient near the open edge or pillar heads). → **Cat 1 −2**.
3. **Brown-on-brown overhead/gate stack** — walnut soffit directly above the teak `G-C` slats; the two warm browns compete slightly instead of contrasting. → **Cat 6 −1**.
4. **Downlight trims lose contrast** on dark walnut (still visible, weaker than host). → **Cat 6 −1**.
5. **Pillar heads butt the soffit with no reveal / no visible underside drip.** → **Cat 2 −1**.
6. **Gate slats show slight width irregularity and streaky grain** near centre. → **Cat 3 −1**.

**Engine artifacts (separate, capped −4):** granite micro-grain re-synthesis (Cat 4 −2); flat synthetic daylight / foliage over-sharpening (Cat 1 −1). **Total −3.**

## 4. Real-World Built Precedent
Chennai/Coimbatore independent-house gate canopy / car-porch idiom: RCC slab with chocolate-walnut exterior-emulsion painted soffit and recessed downlights over ivory pillars and compound wall with a teak-tone gate, a very common TN builder-villa street type. Not showroom/CGI-capped.

## 5. Score
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & Believability | 20 | **17** | −2 flat fill, no falloff (F2); −1 engine |
| 2 | Mason-Buildable Wall & Plaster | 20 | **19** | −1 pillar-head/soffit junction (F5) |
| 3 | Gate & Mechanics | 15 | **14** | −1 slat irregularity (F6) |
| 4 | Granite Pattern, Slope & Drainage | 15 | **13** | −2 engine micro-grain |
| 5 | Bench, Garden & Tap | — | **N/A (not present inside)** | — |
| 6 | Palette, Lighting & Sconce | 10 | **8** | −1 brown-on-brown (F3); −1 downlight contrast (F4) |
| 7 | Restraint, Proportion & Owner Pride | 10 | **9** | −1 variable barely legible in wide frame (F1) |
| | **Raw** | **90** | **80** | Engine total −3 (≤ −4 cap) |
| | **Normalized** | **100** | **89** | round(80/90×100) = 88.9 |

## Verdict
**APPROVE (Reviewer #1) — Gold-band score, 89/100.** All applicable AZ gates PASS; colour hits `#463122` and the host lock is the cleanest of the four candidates. Per rubric §1.2 this is not a final approval: it needs Gemini 4 Neon's blind review; the published score is the lower of the two (Gold only if that lower score is ≥ 88).

**Worst visible flaw:** the soffit band is so thin in this wide inside frame that the A/B variable is hard to judge at normal viewing distance.
**Optional surgical polish:** pair with an upward `Z7`-style soffit crop for the owner decision; add a soft daylight gradient; give downlights a slim brushed trim ring.
