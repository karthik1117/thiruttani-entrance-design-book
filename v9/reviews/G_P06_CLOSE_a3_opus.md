# Blind Review — `G_P06_CLOSE_a3` (Block B `2×3 ft` Granite Pattern Detail Proof, `P06` Border + Corner Design)

**Reviewer:** Independent Blind Reviewer #1 — Claude Opus 5.5 (`claude-opus-5-5`), Rev 3 rubric (`V9_RUBRIC_100.md` V9.3)
**Inputs read:** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, `refs/parking_6_patterns_owner.png`, `attempts/G_P06_CLOSE_a3.png` only. No other reviews, logs or attempts were opened.
**Date:** 8 Dec 2026

## 1. Calibration confirmation
- `A03_V1`, `A05_V1`, `A06_V1`, `A04_V2`, `A04_V_IN` = **0/100**.
- Mid-scale REVISE anchor = **74–79**.
- `liked_M01` without NB1 = **~90–93**.

## 2. Module-scale check (decisive)
- **Scale reference:** The 16 in (406 mm) charcoal dado is ~110 px tall at the wall plane, which gives **~0.27 px/mm**. The camera is the same as the other P0x proofs (pillars, dado and drain at identical pixel positions).
- **Landing panel inner grid (2 rows × 3 columns):**
  - Column dividers at y ≈ 320–380 sit at x ≈ 150 / 599 / 1060 / 1500 → cells **~455–465 px wide ≈ 1.55–1.7 m**.
  - Row strips at y ≈ 298 / 351 / 414 → cells **~53–63 px deep ≈ 0.43–0.46 m** (a full 609.6 mm module occupies ~71–90 px at this depth).
  - **Cells ≈ 1.6 × 0.45 m (≈ 3.5 : 1 planks).**
- **Slope panel inner grid (2 × 3):**
  - Dividers at y = 580 sit at x ≈ 94 / 597 / 1076 / 1578 → **~490 px**, where a verified 914 mm module pitch spans ~320 px → **≈ 1.4 m**.
  - Row strips at y ≈ 506 / 654 / 842 → **≈ 1.14 module depths ≈ 0.70 m**.
  - **Cells ≈ 1.4 × 0.7 m (≈ 2 : 1).**
- **Conclusion:** The inner "granite grid" is **not built from `2×3 ft` (609.6 × 914.4 mm, 3:2) modules**. It is a 3-column ladder of oversized slabs about 1.5× too long, with landing cells about 0.75× too shallow. The owner's Border + Corner panel shows a 3:2-ish grid of module-sized slabs inside the inner border.
- **Elements that do match P06:**
  - Dark perimeter band (dado-base strip + front band).
  - Light-grey frame.
  - Inner dark border.
  - Pentagon corner keys at the four inner corners.
  - 90° corners.
  - Continuous full-width SS crest drain between the two carpets.

## 3. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 | **PASS** | Host walls unchanged; 1 move per bay. |
| AZ-2 | **N/A (out of frame)** | |
| AZ-3 | **N/A (out of frame)** | |
| AZ-4 | **FAIL** | **Inner grid violates the exact `3:2` `2×3 ft` nominal pitch:** ~1.6 × 0.45 m cells on the landing and ~1.4 × 0.7 m cells on the slope, measured against the 16 in dado. The frame and corner-key vocabulary is right, but the stone module is not. |
| AZ-5 | **PASS (visible part)** | |
| AZ-6 | **PASS** | No text. |
| AZ-7 | **PASS (partial)** | Continuous full-width flush SS crest drain; landing ≈ 4 ft deep. |
| AZ-8 | **N/A** | |
| AZ-9 | **PASS** | Host identical. |

## 4. Concrete visible flaws
1. **WORST — Wrong module size / proportion (AZ-4):** The landing cells are long thin ~3.5:1 planks and the slope cells are ~2:1 at ~1.4 m. Neither can be laid with the owner's `2×3 ft` slabs without extra mid-joints. A mason ordering from this image would order the wrong stone.
2. **The two carpets do not share a module:** The landing cells are shallower than the slope cells, and the column dividers drift (599 / 1064 above the drain vs 597 / 1076 below). Two different grids sit across one drain (Cat 4).
3. **Slope / grade break not legible (Cat 4):** The near carpet is coplanar with the landing carpet.
4. **Corner keys sit inside the vehicle wheel path on the slope carpet:** The blueprint says "keep stout corner returns outside vehicle wheel sweeps" (Cat 7).
5. **Gate-bay sliver beyond `C2` (Cat 7).**
6. **Engine (capped):** strong micro-curl granite grain across the large uncut fields; flat synthetic light.

## 5. Real-world built precedent
Framed "carpet" granite inlays with corner keys are common in South Indian villa porches and courtyards. This one is buildable only if re-gridded to the `2×3 ft` module.

## 6. Score
| # | Category | Max | Score |
|---|---|---:|---:|
| — | **AZ-4 FAIL → Automatic Zero** | 100 | **0** |

*(For information only, not published: the frame, corner keys and drain read cleanly. Re-gridded to true 3:2 modules, this would compete with P01.)*

**Opus verdict: REJECT — 0 / 100 (AZ-4 FAIL).** Because this is attempt `a3`, archive it to `not_passed/` with the reason "inner grid not on the 2×3 ft 3:2 module (~1.6 × 0.45 m landing / ~1.4 × 0.7 m slope cells)".

**Worst visible flaw:** the inner granite grid cells are ~1.4–1.6 m long and not 3:2. They are not `2×3 ft` modules.

**Surgical fixes (if ever re-run):**
- Lay the inner field as true 609.6 × 914.4 mm 3:2 modules inside the inner border, about 5–6 modules across `L–C2` and 2 full module rows on the landing, so the landing reads ≈ 4 ft deep.
- Keep one shared module and column alignment across the drain.
- Move the corner keys outside the wheel sweep.
- Show the grade change at the drain.
