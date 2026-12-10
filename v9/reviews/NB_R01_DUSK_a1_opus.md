# NB_R01_DUSK_a1 — Blind Review #1 (Claude Opus 5.5)

**Render:** `attempts/NB_R01_DUSK_a1.png` (1024×1536)
**Host lock:** `attempts/NB_R01_FLUSH_a2.png` (daylight)
**Slot:** `R01` right-stub flush brushed `SS 304` plaque, `MUNIRATHINAM &` / `KALAVATI NILAYA`, blue-hour dusk, lit ONLY by the warm 3000K down-beam of the matte-black stub sconce + the smooth walnut soffit downlight.
**Rubric:** `V9_RUBRIC_100.md` Rev 3 (V9.3) · **Blueprint:** `V9_CONSENSUS_BLUEPRINT.md` Rev 2
**Inputs read:** blueprint, rubric, host lock, this PNG only (blind; no other reviews, logs or generator notes).

## 1. Reviewer model & calibration confirmation
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated: A03/A05/A06/A04_V2/A04_V_IN = 0; clean-but-unbuildable mid-scale = ~76 REVISE; `liked_M01` without NB1 ≈ 90–93.

## 2. Automatic-Zero gates

| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | PASS | Right stub is plain warm-ivory plaster with no grooves or relief. The flush plaque is a mounted plate, not a plaster move. |
| AZ-2 | N/A (out of crop) | No gate in frame. |
| AZ-3 | PASS | One plain SS bib tap, centred, with no niche, shelf, trough or props. The floor and pad are out of crop, so the spout height can't be taped. It sits about 9–12 in above the charcoal dado line, the same position as the approved daylight host. |
| AZ-4 | N/A (out of crop) | No paving in frame. |
| AZ-5 | N/A (out of crop) / no drift | One downlight visible, same position as the host. Coping is level and the stub geometry is unchanged. |
| AZ-6 | PASS | Text reads exactly `MUNIRATHINAM &` / `KALAVATI NILAYA` (checked letter by letter on a zoomed crop; no extra glyphs). No fascia NB1 text. The soffit is smooth flat walnut paint with zero wood grain. No backlight, halo or LED edge on the plaque. No terracotta. |
| AZ-7 | N/A | Outside slope is out of crop. |
| AZ-8 | N/A | Outside face. The sconce is on the outside stub, which is allowed. |
| AZ-9 | PASS | Plaque, sconce, tap, coping, dado, soffit opening and foliage line all match the host. Only the lighting and the sky changed. |

**All applicable gates PASS.**

## 3. Concrete visible flaws (before scoring)
1. **WORST: downlight with no light pool.** The soffit downlight is shown fully lit, but it throws no visible warm pool or graze on the coping top or the upper wall below it. The coping reads as ambient-lit only, which is inconsistent lighting logic. **Cat 6 −1.**
2. **Exposure-lifted neutral walls.** The unlit left pillar return and the right return wall stay neutral beige and fairly bright. They don't pick up the cool blue-hour ambient that the saturated cobalt sky implies, which reads as a lifted, synthetic exposure. **Cat 6 −1, Cat 1 −1.**
3. **Plaster micro-texture (engine).** At 1:1, the stub plaster shows a fine vermiculated, wallpaper-like squiggle (clearest around the tap). This is an engine artefact. **Cat 1 −1 (engine, capped).**
4. **Tap handle doesn't match the spec.** It is an open cross-head handle. The spec calls for a lockable or loose-key bib tap with hose thread. **Cat 5 −1.**
5. **Coping reads cast, not drip-formed.** The coping has blotchy staining and its underside drip groove is not legible. **Cat 2 −1.**
6. **Plaque slightly dominant.** It fills about 75% of the stub width, a little heavy against the restrained stack. **Cat 7 −1.**

Engine-artifact deductions: −1 (well under the −4 cap).

## 4. Real-world precedent
A brushed-SS engraved name plate on a plain plastered gate stub, with a cylindrical matte-black down-sconce above and a garden bib tap below. This is typical of new independent villas in Chennai (Anna Nagar / Besant Nagar) and Bangalore (JP Nagar / Whitefield). It is not showroom-styled, so the ≤78 cap does not apply.

## 5. Score (tight close-up, normalised)

| # | Category | Max | Applicable | Earned | Notes |
|---|---|---:|---|---:|---|
| 1 | Photorealism & believability | 20 | Yes | 17 | −1 engine plaster texture; −1 lifted exposure; −1 slightly over-saturated cobalt sky |
| 2 | Wall & plaster crispness | 20 | Yes | 18 | −1 coping drip not legible; −1 coping stain blotch reads cast |
| 3 | Gate & mechanics | 15 | N/A (out of crop) | — | |
| 4 | Granite, slope & drains | 15 | N/A (out of crop) | — | |
| 5 | Bench / garden / tap | 10 | Yes (tap only) | 9 | −1 cross-head, non-lockable handle |
| 6 | Palette, lighting & sconce discipline | 10 | Yes | 8 | −1 downlight casts no pool; −1 walls lack blue ambient |
| 7 | Restraint & owner pride | 10 | Yes | 9 | −1 plaque slightly dominant |
| | **Raw** | | **70** | **61** | |
| | **Normalised** | | | **87 / 100** | round(61/70×100) |

What works: the warm 3000K sconce down-graze sits correctly on the upper plaque with a soft fall-off. There is zero halo or backlight. Spelling is exact. The soffit is smooth and grain-free. The host lock is faithful.

## Verdict
**APPROVE (Real-House Buildable band, 87): Reviewer #1 only.** Under §1.2 a single review cannot place a render in `approved/`. It needs Gemini 4 Neon's blind score, and the lower of the two is published.

Optional polish for a later attempt: add a faint warm pool from the soffit downlight onto the coping top; let the unlit returns take a slight cool blue-hour cast; swap to a loose-key bib tap.
