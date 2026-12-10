# Blind Review — `R01_DUSK_Z1_a1` (Reviewer #1: Claude Opus 5.5)

- **Candidate:** `attempts/R01_DUSK_Z1_a1.png` (1536×1024)
- **Host lock:** `approved/R01_Z1.png` (1536×1024; same size, same frame)
- **Brief tested:** warm 3000K blue-hour dusk from ONLY the existing soffit downlights + matte-black pillar sconce; zero LED strips, backlighting or gimmicks.
- **Inputs read (blind):** `docs/V9_CONSENSUS_BLUEPRINT.md`, `docs/V9_RUBRIC_100.md`, host PNG, candidate PNG. No other reviews, logs or attempts opened.

## 1. Reviewer model & calibration
Claude Opus 5.5 (`claude-opus-5-5`). Calibrated from the Rubric §2 table: A03/A05/A06/A04_V2 gimmick renders = 0; clean-but-flawed mid-scale = 76 (REVISE); owner-liked `liked_M01` without NB1 ≈ 90–93. The anchor images were not opened (blind brief limited inputs); calibration uses the table text.

## 2. Host 1:1 geometry check
Pixel-for-pixel frame match with the host: L–C1 bay with one flat raised `W-R` border frame, C1 pillar + charcoal boot, C1–C2 `W-F` flutes at right, coping, floating dark granite bench, P01 paving, the 2 soffit downlights and the single C1 sconce, all in the same positions and forms. Daylight leaf/sky content correctly swapped for blue-hour sky. **No geometry drift found.**

## 3. Automatic-Zero gates
| Gate | Result | Evidence |
|---|---|---|
| AZ-1 Wall gimmicks | **PASS** | One flat raised border frame on L–C1 (≤15 mm read), plain flutes on C1–C2, no relief/jaali/curves. Nothing glows inside any groove or border. |
| AZ-2 Gate motifs/mechanics | N/A (out of crop) | No gate in frame. |
| AZ-3 Tap shrines/props | **PASS** (tap N/A out of crop) | No props, no tap, no staged objects. |
| AZ-4 Granite & pattern | **PASS** (with deduction) | P01 running bond, black strips intact, light grey. Fine leaf-squiggle micro-grain is louder than in the host at 1:1 but is not loud multi-hop paisley at normal viewing distance → engine deduction. |
| AZ-5 Structure & light count | **PASS** | Pillar and canopy unchanged; 2 downlights in crop = host's 2; 1 sconce = host's 1; no added fixtures. Coping on one level. Gate proud/headroom N/A in crop. |
| AZ-6 Owner bans & text | **PASS** | Soffit is plain painted plaster; no NB1, no terracotta, no LED in grooves, no backlit panels, no text. |
| AZ-7 Slope/drains | N/A (out of crop) | No forecourt slope in frame. |
| AZ-8 Inside courtyard | N/A | Outside view. |
| AZ-9 Host-identity lock | N/A (Block C) — host lock checked anyway: **PASS** | Only lighting changed. |

**Brief compliance:** bench underside is dark (no strip); no linear sources anywhere; the coping/upper-wall glow peaks line up under the two downlights (x≈120–300 and x≈850–950), so it reads as downlight wash, not a hidden grazer.

## 4. §5 `Z1` pass criteria
| Criterion | Result |
|---|---|
| Crisp flush groove or flat ≤15 mm border return | **PASS**: the border frame's lit top edge and shadowed lower edge read clearly at dusk. |
| Clean pillar junction | **PASS** |
| Weathered coping fall & drip edge | **PASS** (softened, see flaw 2) |
| Exterior Series A base (charcoal dado) | **PASS** |
| "Daylight" wording | Read as host-mode wording: the daylight proof is the locked host `R01_Z1`. This dusk derivative keeps every detail legible. |

## 5. Concrete visible flaws (before scoring)
1. **WORST: flat, near-uniform exposure.** Plaster and paving are evenly bright across the whole bay, including the far-left area beyond the left downlight's reach. Blue-hour ambient never reaches a surface: the scene reads as a warm-graded daylight plate with the sky swapped. → **Cat 1 −2, Cat 6 −1**
2. **Soft, diffuse downlight scallops.** No defined cone cut-off. The glow band under the coping washes out the drip-edge shadow line. → **Cat 2 −1, Cat 6 −1**
3. **Palette drift.** Warm ivory plaster has gone tan/amber-beige and slightly muddy, beyond a clean 3000K read. → **Cat 6 −1, Cat 7 −1**
4. **Engine artifacts** (listed separately, capped): a leaf-squiggle micro-grain on the paving and bench granite, louder than in the host. → **Cat 1 −1, Cat 4 −1 (engine total −2 / cap −4)**

## 6. Real-world precedent
A contemporary Chennai/Bangalore villa compound portico (Anna Nagar / Whitefield type) with recessed soffit downlights and matte-black up/down pillar sconces lighting a plain plastered boundary wall and granite bench at dusk. It reads as a built street precedent, not a showroom, so the ≤78 cap does not apply.

## 7. Score (Z1 close-up: Cat 3 N/A)
| # | Category | Max | Score | Deductions |
|---|---|---:|---:|---|
| 1 | Photorealism & believability | 20 | 17 | −2 flat exposure / no ambient (real); −1 micro-grain (engine) |
| 2 | Wall & plaster crispness | 20 | 19 | −1 drip-shadow line washed by glow |
| 3 | Gate & mechanics | — | N/A | out of crop |
| 4 | Granite pattern | 15 | 14 | −1 micro-grain (engine) |
| 5 | Bench / garden / tap | 10 | 10 | Bench underside dark per brief; support shadow reads |
| 6 | Palette, lighting & sconce discipline | 10 | 7 | −1 no ambient balance; −1 soft scallops; −1 tan drift |
| 7 | Restraint & owner pride | 10 | 9 | −1 slightly muddy beige mood |
| | **Raw** | **85** | **76** | Engine-artifact total −2 (cap −4) |
| | **Normalized** | | **89 / 100** | round(76/85×100) |

## 8. Verdict
**APPROVE (Gold Tier eligible): Reviewer #1 score 89/100.** All applicable AZ gates and §5 criteria pass. Under Rubric §1.2 this single review cannot finalise approval: the published score is the lower of this and the Gemini 4 Neon blind score.

**Worst visible flaw:** near-uniform, warm-graded exposure. The dusk reads as daylight with a blue sky, not as pooled downlight + sconce light falling off into blue-hour ambient.

**Optional polish (not required to pass):** let the wall fall off toward the far left, outside the downlight cones, with a faint cool fill; define each downlight scallop's cone edge; pull the plaster back toward warm ivory.
