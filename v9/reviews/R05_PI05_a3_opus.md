# Blind Review — `R05_PI05_a3` (Block B · Inside · `P05` 45° Diagonal Grid on locked `R05` Inside Host)

**Reviewer:** Independent Blind Reviewer #1 — Claude Opus 5.5 (`claude-opus-5-5`)
**Date:** 8 Dec 2026 · **Rubric:** `V9_RUBRIC_100.md` Rev 3 · **Spec:** `V9_CONSENSUS_BLUEPRINT.md` Rev 2
**Files opened:** this render, `approved/R05_V_IN.png` (locked host), `refs/bases/CLEAN_V8_INSIDE_WIDE.png`, `refs/parking_6_patterns_owner.png`, `V8_AMBITIOUS/approved/A04_V_IN.png` (grain anchor). No other reviews, logs or attempts opened.
**Image:** 1846 × 852 px, the same frame as the host. Measurements are luminance scans down columns x=700 (gate) and x=1200 (inside `C1–C2` bay) and dark-strip scans along floor rows y=780 and y=830.

---

## 1. Calibration confirmation
- `A03_V1`, `A05_V1`, `A06_V1`, `A04_V2`, `A04_V_IN` = **0 / 100**. Mid-scale clean-but-flawed ≈ **76** (REVISE). `liked_M01` without NB1 ≈ **90–93** (Gold). The grain anchor `A04_V_IN` has visible swirl micro-grain; anything equal to it or cleaner passes AZ-4 with a deduction.
- **AZ-9 is strict:** the only change allowed from `R05_V_IN.png` is the paving pattern (P04 → P05) plus its bold straight perimeter border.

## 2. Host-lock and pattern measurements

| Element | Host `R05_V_IN` | `R05_PI05_a3` | Drift |
|---|---:|---:|---|
| Gate top rail (y) | 330 | ≈336 | fine (≈−6 px) |
| Inside-bay coping (y) | 383 | 383 | — |
| Upper / lower datum grooves (y) | 461 / 516 | 474 / 527 | both moved **down** 11–13 px |
| Dado top (y) | 621 | 603 | **dado raised ≈18 px (≈4.5 in)** |
| Wicket stile seam | SS stile at x≈515 framing the wicket | **absent**: slats run unbroken from x≈380 to 1025 | **wicket frame removed** |
| Dado finish | smooth matte charcoal | visibly sandy/stippled texture | finish changed |

**Diagonal module test.** Rows of the floor image run parallel to the wall, so for a 3:2 slab rotated 45° the two families of diagonal lines would cross a row at periods in a ratio of 1.5. Measured at y=780:
- "/" family: 60, 294, 515, 748, 979, 1205, 1428 (period ≈ 221–234 px)
- "\\" family: 128, 370, 604, 835, 1065, 1296, 1534 (period ≈ 230–242 px)

The ratio is **≈1.0**, so the slabs are **square (1:1)**, not 2×3. Their image slopes are near-mirror (+127 / −111 px between y=780 and y=830), which confirms a ±45° square diamond grid. The owner reference's diagonal panel is also loosely drawn, but the rubric locks the exact 3:2 pitch.

## 3. Automatic-Zero gates

| Gate | Result | Evidence |
|---|---|---|
| **AZ-1** Wall gimmicks | **PASS** | Only the two allowed datum grooves inside. No relief or decorative grooves. |
| **AZ-2** Gate motif & mechanics | **FAIL** | **The wicket is not legible as a nested wicket.** Three hinges on the left stile (y≈395, 465, 600), a pull at x≈520 and a lock at x≈545 are present, but there is **no wicket stile or seam**: the slats run uniformly across the full leaf. That reads as a full leaf hinged on its left edge, which contradicts a sliding leaf with a nested ~3 ft wicket. There is no defined swing edge, opening width or frame for the fabricator, so this meets the "wicket missing" trigger. |
| **AZ-3** Taps/props | **PASS** | None in view. |
| **AZ-4** `2×3` granite & pattern | **FAIL** | **Square diamond modules instead of exact 3:2** (both line families have the same ≈230 px period; see §2). A straight black perimeter border is present and the colour is light grey. The swirl micro-grain is about equal to `A04_V_IN`, which on its own would only be a deduction. Phantom thin joint lines also cut across slabs near the back border (x≈70–370 and x≈480–590 at y≈690–725, and x≈1000–1120 at y≈695). |
| **AZ-5** Structure, height & lights | **PASS** | Gate top y≈336 against coping 383 is ≈47 px, **≈12 in proud** (in band). Headroom ≥ 9 in. Pillars and canopy match. Downlights **1-3-1-2** (x≈200 / 487, 637, 780 / 1208 / 1455, 1588). |
| **AZ-6** Bans & text | **PASS (note)** | No plaques or text. The lock face is a keyhole glyph that, at normal viewing, can read like a "9"; it is not text, so this is a deduction only. |
| **AZ-7** Outside slope | **N/A** | Inside view. |
| **AZ-8** Inside courtyard & track | **PASS** | A flush SS track/strip runs along the wall base (y≈669–674) behind `C2–C1–L`. Both grooves continue from the right return. No inside fixtures or sconces. Charcoal dado present, though textured. |
| **AZ-9** Host identity | **FAIL** | (a) **Wicket frame/stile removed**, which changes the gate form; (b) **dado raised ≈18 px** with a textured finish instead of smooth; (c) **both datum grooves moved down 11–13 px**. All three are named AZ-9 items and none is the tested paving variable. |

**Three gates fail (AZ-2, AZ-4 and AZ-9), so the TOTAL SCORE is 0 / 100.**

## 4. Concrete visible flaws (listed before scoring)
1. **WORST: the P05 grid uses square diamonds, not 2×3 slabs.** This breaks the module truth the whole Block B study exists to show. *(Cat 4, −6 in the diagnostic score)*
2. **The wicket seam/stile has vanished.** Hinges and a pull sit on an undivided leaf, so the gate reads as a hinged swing panel. *(Cat 3, −5)*
3. **The dado is raised ≈4.5 in, has a sandy stipple texture and the grooves have shifted down ≈3 in**, so the wall proportions drift from the host. *(Cat 2, −3)*
4. **Phantom joint lines and ghost seams** cross slabs near the back border, and the border mitres at the gate track are muddy. *(Cat 4, −1; Cat 1, −1)*
5. **The lock escutcheon glyph reads as a "9"** at normal viewing distance. *(Cat 6, −1)*
6. **Engine artifacts (capped):** swirl micro-grain equal to the anchor, slightly flat synthetic light. *(Cat 1 −2, Cat 4 −1; combined −3, within the −4 cap)*

## 5. Real-world precedent
The closest type is the inside of a contemporary Chennai/Bangalore villa compound with an SS-framed vertical-teak sliding gate and a diagonal honed granite courtyard in a black border. The type is plausible, but the swing-door gate reading and the square tiles do not match a built 2×3 courtyard of this kind.

## 6. Score

| # | Category | Max | Diagnostic (non-binding) | Notes |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | 15 | Believable overall. Engine −2; ghost joints −1; staged evenness −2. |
| 2 | Wall & plaster crispness | 20 | 16 | Grooves crisp but displaced; dado raised and textured (−3); minor (−1). |
| 3 | Gate & mechanics | 15 | 8 | No wicket seam (−5); hardware otherwise plausible; proud OK (−2 for hinge styling inconsistency). |
| 4 | Granite, pattern & drainage | 15 | 6 | Square, not 3:2 (−6); ghost joints (−1); engine (−1); no visible perimeter drain (−1). |
| 5 | Bench, garden & tap | 10 | 9 (N/A in frame; host-carried) | Nothing visible to fault. |
| 6 | Palette, lighting & sconces | 10 | 8 | Host palette kept, no inside sconces. "9" glyph (−1); teak saturation (−1). |
| 7 | Restraint & owner pride | 10 | 7 | Calm, but the wrong module and gate reading reduce owner trust (−3). |
| | **Diagnostic sum** | 100 | **69** | Shown only to guide fixes. |
| | **PUBLISHED SCORE** | **100** | **0 / 100** | **AZ-2 + AZ-4 + AZ-9 FAIL** |

### Verdict: **REJECT — 0 / 100** (AZ-2: wicket seam missing; AZ-4: square 1:1 diamonds instead of 3:2; AZ-9: gate, dado and groove drift from the locked `R05_V_IN` host)

### Fixes for the next attempt
1. Re-edit **from `R05_V_IN.png` itself**, changing only the floor. Keep the host's **SS wicket stile at x≈515**, its slat spacing, the dado top at y≈621 (smooth matte) and the grooves at y≈461 and ≈516.
2. P05: lay **2×3 (3:2) slabs rotated 45°**, so the two line families have **different spacings (ratio 1.5)** along any wall-parallel line. Use stout straight closure cuts against a **bold straight black perimeter band** and no ghost joints.
3. Use a plain lock escutcheon with no glyph that could read as a number.
