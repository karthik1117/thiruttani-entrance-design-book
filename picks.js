// Hand-written picks for the easy design book. Pictures are named by round id and file name;
// the page finds them in lib/data.js. Judgements are Claude's own, from the pictures and the round reviews.
window.PICKS = {
  updated: "17 Dec 2026",
  headline: "Four designs are worth building. Kovil Stripe is the most striking and the most local. Chettinad Ivory is the calmest and safest. Lantern Slot matches the house best. Walnut Crown is the warmest at night.",
  intro: "Every design from 14 rounds was looked at again for this page. Only V11 designs follow all of your rules (four pillars and canopy kept, one sliding gate with a small door, the real granite, plaster and paint only), so the picks come from V11. Older rounds are in their own tabs.",
  howto: [
    "Start with the four picks below. Tap a picture to see it large; swipe or use the arrow keys to move through them.",
    "Open “Top picks by part” to compare gates, walls, seats, paving, name boards and lighting side by side.",
    "Choose one of each part there and copy the prompt it writes, to try your own mix in an image app."
  ],
  shortlist: [
    {
      code: "N05", name: "Kovil Stripe", role: "Most striking · the temple-town look",
      imgs: [["V11", "N05_ROAD_LEFT_DUSK.png", "From the road, dusk"], ["V11", "N05_FRONT_MORNING.png", "Front, morning"], ["V11", "N05_DOOR_DETAIL.png", "Gate and small door"], ["V11", "N05_GATE_OPEN.png", "Gate open"]],
      verdict: "The one people will remember. Broad lime-white and red-oxide stripes say Tamil temple town, the stepped pillar caps and studded teak gate finish it, and almost all of it is paint and plaster.",
      pros: ["Recognisable from the road by day and by night.", "The stripes are paint on plaster: the biggest effect for the least money.", "The dark studded gate is warm and traditional without copying the wall.", "Trade notes and a numbered lighting plan already exist (V11 detailed book)."],
      cons: ["Red oxide fades in full sun and shows splash marks; expect to repaint the stripe band every few years (estimate).", "Keep the stripes to the low bands. Views that striped the whole right wall look busy.", "The seat in the pictures is a loose stone slab.", "The paving is drawn with slabs too large."],
      change: "Build the seat into the left wall at sitting height, keep a black granite splash base under the stripes, and lay small 2 × 3 ft slabs, five across the gate.",
      trades: "N05"
    },
    {
      code: "N07", name: "Chettinad Ivory", role: "Calmest · the safe choice",
      imgs: [["V11", "N07_ROAD_LEFT_DUSK.png", "From the road, dusk"], ["V11", "N07_FRONT_MORNING.png", "Front, morning"], ["V11", "N07_DOOR_DETAIL.png", "Gate and small door"], ["V11", "N07_GATE_OPEN.png", "Gate open"]],
      verdict: "Quiet, rich and hard to get wrong: ivory panels framed in raised plaster, a red-oxide seat, one thin indigo line and a dark wood gate with a brass pull. It should still look right in 20 years.",
      pros: ["Raised plaster frames give real depth with no stone glued on.", "Framed panels hide patch repairs and hairline cracks.", "The dark wood gate and brass pull match the house's walnut.", "The least likely of the four to look dated."],
      cons: ["Ivory shows monsoon splash and algae at the base unless it has a dark base.", "By day it is less striking from the road than Kovil Stripe.", "The indigo line must stay thin; painted thick it looks like tape.", "The paving is drawn with slabs too large."],
      change: "Put dark granite skirting under every bay, build the seat into the wall, and keep the indigo line to a single fine groove.",
      trades: "N07"
    },
    {
      code: "N02", name: "Lantern Slot", role: "Closest to the house",
      imgs: [["V11", "N02_ROAD_LEFT_DUSK.png", "From the road, dusk"], ["V11", "N02_FRONT_MORNING.png", "Front, morning"], ["V11", "N02_DOOR_DETAIL.png", "Gate and small door"], ["V11", "N02_GATE_OPEN.png", "Gate open"]],
      verdict: "The house's twin: calm cream walls, a charcoal slatted gate with a walnut small door, and one tall amber cutwork screen that repeats the tower's light. Best at night.",
      pros: ["Uses the house's own colours: charcoal, walnut, cream and amber.", "One glowing screen is a clear signature without clutter.", "The walnut small door shows visitors where to walk.", "Plain cream walls are the easiest to keep clean."],
      cons: ["A dark metal gate gets very hot in summer sun and shows dust.", "The lit screen needs a sealed, insect-proof light box that opens for repairs.", "In one view the screen frame rose above the wall top; it must stay below.", "Plainer than the others by day."],
      change: "Keep the screen inside the wall height, ask for a sealed light box with a removable cover, and consider dark grey rather than pure black for the gate.",
      trades: "N02"
    },
    {
      code: "N01", name: "Walnut Crown", role: "Warmest at night",
      imgs: [["V11", "N01_ROAD_LEFT_DUSK.png", "From the road, dusk"], ["V11", "N01_FRONT_MORNING.png", "Front, morning"], ["V11", "N01_WELCOME.png", "Welcome lighting"], ["V11", "N01_MONSOON.png", "Monsoon"]],
      verdict: "The canopy edge becomes walnut-painted flutes with a light line under it, like the terrace band on the house, over a horizontal teak gate. Warm, modern and rich.",
      pros: ["Ties the canopy to the house's terrace band.", "The light line makes the canopy float at night.", "The horizontal teak-look gate looks expensive."],
      cons: ["Walnut paint on the canopy edge faces sun and rain and needs repainting sooner than cream.", "Horizontal slats hold dust on every ledge.", "The most 'modern villa' of the four and the least local.", "No trade notes or lighting plan were drawn for it yet."],
      change: "Use exterior wood-effect paint with a UV top coat on the canopy edge; choose vertical slats if dust matters more than looks."
    }
  ],
  also: [
    { code: "K02", name: "Kovil Walnut", img: ["V11", "K02_ROAD_LEFT_DUSK.png"], why: "Kovil Stripe with Walnut Crown's walnut canopy edge. The strongest mix of two picks; busier than either." },
    { code: "C02", name: "Chettinad Brass Gate", img: ["V11", "C02_ROAD_LEFT_DUSK.png"], why: "Chettinad Ivory with a panelled dark gate and brass studs and a red seat. More traditional; heavier gate." },
    { code: "K01", name: "Kovil Thinnai", img: ["V11", "K01_ROAD_LEFT_DUSK.png"], why: "Kovil Stripe with a lit built-in thinnai and GOVINDAM on the wall. Shows the seat done right." },
    { code: "C03", name: "Chettinad Indigo Gate", img: ["V11", "C03_ROAD_LEFT_DUSK.png"], why: "An indigo-painted panelled gate. Bold and unusual; the colour is a taste test." },
    { code: "N06", name: "Kerala Verandah", img: ["V11", "N06_ROAD_LEFT_DUSK.png"], why: "Lime-white walls over a laterite-red dado and black lanterns. Warm Kerala feel; less depth in the walls." },
    { code: "N10", name: "Resort Teak", img: ["V11", "N10_ROAD_LEFT_DUSK.png"], why: "Plain cream walls, lit seat and a rich horizontal teak gate. Pleasant but anonymous." }
  ],
  avoid: [
    { code: "N08", name: "Garden Wall", img: ["V11", "N08_ROAD_LEFT_DUSK.png"], why: "Two of three views did not pass: the trellis rises above the wall into the open gap, and the olive walls look dull by day." },
    { code: "N09", name: "Pondicherry Ochre", img: ["V11", "N09_ROAD_LEFT_DUSK.png"], why: "Whole walls in ochre fight the cream house, and the grey gate matches nothing on it." },
    { code: "N04", name: "Charcoal and Brass", img: ["V11", "N04_FRONT_MORNING.png"], why: "Dark walls soak up summer heat and look heavy by day; it only works at night." },
    { code: "V8", name: "V8 Ambitious designs", img: ["V8", null], why: "You rejected these: woven cube walls, the gate copying the wall, the tap shrine and brass pots." }
  ],
  library: {
    intro: "Each row compares one part across the designs, best first. Pictures are zoomed in on that part; tap one to see the whole design. Choose one of each and the prompt at the bottom writes itself.",
    template: "Edit this photo of our house entrance. Keep the four pillars, the flat canopy, the Ganesha tower and the house behind exactly where they are, and make it look like a real photograph. The left walls end one block lower than now, with a slim coping and a tall open gap under the canopy. Upper walls are cement plaster and paint only. {wall} {pillars} {gate} {seat} {paving} {name} {light} No people, no other text.",
    groups: [
      { key: "wall", title: "Wall look", note: "The biggest decision: it sets the whole character.", items: [
        { code: "N05", title: "Temple stripes", img: ["V11", "N05_DOOR_DETAIL.png"], why: "Broad lime-white and red-oxide bands on the low wall panels.", con: "Red oxide fades; repaint every few years.", words: "Lime-white walls with a low band of broad white and red-oxide temple stripes and a black granite splash base." },
        { code: "N07", title: "Ivory framed panels", img: ["V11", "N07_DOOR_DETAIL.png"], why: "Raised plaster frames round each bay, one thin indigo line.", con: "Needs a dark base against splash.", words: "Eggshell-ivory walls with raised plaster frames round each bay, a stepped plaster cornice and one thin indigo line." },
        { code: "N02", title: "Calm cream with amber screen", img: ["V11", "N02_DOOR_DETAIL.png"], why: "Plain cream with one tall lit cutwork screen in a charcoal frame.", con: "Screen needs a sealed light box.", words: "Calm travertine-cream walls with two fine grooves and one tall narrow amber backlit cutwork screen in a charcoal plaster frame on the middle bay." },
        { code: "N06", title: "Kerala laterite dado", img: ["V11", "N06_FRONT_MORNING.png"], why: "White walls over a red plaster dado scored like laterite blocks.", words: "White lime walls with a laterite-red plaster dado scored into block joints up to seat height." },
        { code: "K03", title: "One striped panel", img: ["V11", "K03_ROAD_LEFT_DUSK.png"], why: "Stripes on the left bay only; the rest calm cream. A lighter dose of Kovil Stripe.", words: "Cream walls with broad white and red-oxide temple stripes on the left bay only." },
        { code: "N04", title: "Charcoal with brass lines", img: ["V11", "N04_FRONT_MORNING.png"], why: "Dark walls framed by cream pillars.", con: "Hot and heavy by day.", words: "Deep charcoal fine-texture walls with thin brass inlay lines, framed by cream pillars and canopy." }
      ]},
      { key: "gate", title: "Gate and small door", note: "All are one sliding gate with the small door built into its right end.", zoom: "gate", items: [
        { code: "N05", title: "Dark teak with brass studs", img: ["V11", "N05_DOOR_DETAIL.png"], crop: [0.83, 0.6, 0.34], why: "Two rows of small studs; traditional and warm.", words: "Dark teak-look sliding gate with two rows of small satin-brass studs." },
        { code: "N07", title: "Dark walnut, vertical", img: ["V11", "N07_DOOR_DETAIL.png"], crop: [0.76, 0.62, 0.42], why: "Plain vertical boards and one long brass pull.", words: "Dark walnut-look vertical-board sliding gate with one long brass pull." },
        { code: "N02", title: "Charcoal slats, walnut door", img: ["V11", "N02_DOOR_DETAIL.png"], crop: [0.82, 0.6, 0.34], why: "Modern; the walnut door marks where to walk.", con: "Hot in summer sun.", words: "Charcoal vertical-slat sliding gate with a warm walnut small door at its right end." },
        { code: "C02", title: "Panelled with brass studs", img: ["V11", "C02_ROAD_LEFT_DUSK.png"], crop: [0.62, 0.57, 0.42], why: "Chettinad framed panels; the richest gate.", con: "Heavier and costlier.", words: "Dark teak-look panelled sliding gate with brass studs and brass pulls." },
        { code: "N01", title: "Horizontal teak", img: ["V11", "N01_FRONT_MORNING.png"], crop: [0.68, 0.5, 0.38], why: "Warm horizontal boards in a black frame.", con: "Ledges hold dust.", words: "Walnut-look horizontal-board sliding gate in a slim black frame." },
        { code: "C03", title: "Indigo panelled", img: ["V11", "C03_ROAD_LEFT_DUSK.png"], crop: [0.62, 0.54, 0.4], why: "A bold coloured gate; a taste test.", words: "Deep indigo panelled sliding gate with brass pulls." }
      ]},
      { key: "pillars", title: "Pillars and canopy edge", note: "Pillars and canopy stay where they are; only their finish changes.", items: [
        { code: "N05", title: "Stepped pillar caps", img: ["V11", "N05_ROAD_LEFT_DUSK.png"], why: "Simple stepped plaster capitals and black granite bases, like temple pillars.", words: "The pillars get simple stepped plaster capitals and black granite bases; the canopy edge stays plain cream." },
        { code: "N01", title: "Walnut fluted canopy edge", img: ["V11", "N01_ROAD_LEFT_DUSK.png"], why: "Walnut flutes with a light line under them, like the house's terrace band.", con: "Repaint sooner.", words: "The canopy edge gets deep vertical plaster flutes painted warm walnut with one continuous warm light line under it." },
        { code: "C01", title: "Chettinad cornice", img: ["V11", "C01_ROAD_LEFT_DUSK.png"], why: "A stepped cornice line under the canopy; calm and classical.", words: "Plain cream pillars with a stepped plaster cornice under the canopy edge." },
        { code: "N02", title: "Plain and slim", img: ["V11", "N02_ROAD_LEFT_DUSK.png"], why: "Leave pillars and canopy plain cream with slim black wall lights.", words: "Pillars and canopy edge stay plain cream with slim black up-and-down wall lights." }
      ]},
      { key: "seat", title: "Seat", note: "Built into the left wall at sitting height.", zoom: "seat", items: [
        { code: "N07", title: "Red-oxide seat", img: ["V11", "N07_DOOR_DETAIL.png"], crop: [0.2, 0.72, 0.38], why: "A polished red-oxide top on a built seat.", words: "A seat built into the left wall at sitting height with a polished red-oxide top." },
        { code: "K01", title: "Lit stone thinnai", img: ["V11", "K01_ROAD_LEFT_DUSK.png"], crop: [0.17, 0.64, 0.34], why: "A built stone ledge with a light line under it.", words: "A built stone thinnai seat against the left wall with a warm light line under it." },
        { code: "N02", title: "Floating lit bench", img: ["V11", "N02_WELCOME.png"], crop: [0.3, 0.55, 0.38], why: "Dark stone top that seems to float on its glow.", words: "A dark stone floating seat built into the left wall with a warm light line beneath." },
        { code: "N03", title: "Framed seat bay", img: ["V11", "N03_FRONT_MORNING.png"], crop: [0.28, 0.5, 0.36], why: "The seat sits in a charcoal frame like a niche.", words: "A seat set into a deep charcoal plaster frame on the left bay." }
      ]},
      { key: "paving", title: "Granite paving pattern", note: "All use your stone: small 2 × 3 ft light grey slabs with thin black strips. A darker rough strip runs to the small door.", items: [
        { code: "P01", title: "Brick bond", img: ["V9", "G_P01_CLOSE.png"], why: "Laid like brickwork. Matches your stone sample and every V11 picture.", words: "Forecourt of light grey speckled granite slabs 2 × 3 ft laid like brickwork with thin black granite strips, rising gently from the road to a flat landing at the gate, with a darker rough 3 ft strip from the road to the small door." },
        { code: "P04", title: "Straight grid", img: ["V9", "G_P04_CLOSE.png"], why: "Slabs in straight rows; calm and easiest to lay.", words: "Forecourt of light grey speckled granite slabs 2 × 3 ft in a straight grid with thin black granite strips, rising gently from the road to a flat landing at the gate, with a darker rough 3 ft strip to the small door." },
        { code: "P06", title: "Grid with border", img: ["V9", "G_P06_CLOSE.png"], why: "A black border frames the landing; formal.", con: "Corner details cost more; did not pass review.", words: "Forecourt of light grey speckled granite slabs 2 × 3 ft framed by a black granite border, rising gently from the road to a flat landing at the gate, with a darker rough 3 ft strip to the small door." },
        { code: "P02", title: "Herringbone", img: ["V9", "G_P02_CLOSE.png"], why: "Lively, but lots of cutting and waste.", con: "Did not pass review.", words: "Forecourt of light grey speckled granite slabs 2 × 3 ft in herringbone with thin black strips, rising gently from the road to a flat landing at the gate." }
      ]},
      { key: "name", title: "Name board", note: "Only your approved family names.", items: [
        { code: "NB4", title: "Tall pillar tablet", img: ["V9", "NB_R03_PILLAR.png"], why: "GOVINDAM down the right pillar; neat and visible from the road.", words: "GOVINDAM in brushed steel letters on a narrow vertical charcoal tablet on the right pillar." },
        { code: "NB1", title: "Flush steel plaque", img: ["V9", "NB_R01_FLUSH.png"], why: "Brushed steel plaque on the short right wall; plain and lasting.", words: "A brushed steel name plaque reading KANTAM NILAYAM on the short right wall." },
        { code: "NB3", title: "Recessed niche", img: ["V9", "NB_R05_RECESS.png"], why: "Name set in a shallow charcoal recess; very tidy.", words: "KANTAM NILAYAM on a small plate in a shallow charcoal recess on the short right wall." },
        { code: "NB5", title: "Low garden pier", img: ["V9", "R03_V_NB5.png"], why: "A low pier at the garden corner; friendly at eye level.", con: "Takes garden space.", words: "GOVINDAM on a low granite-capped pier at the front corner of the garden." },
        { code: "NB2", title: "Hanging board", img: ["V9", "NB_R06_HANGER.png"], why: "A board hung on rods from the canopy.", con: "Check headroom before ordering.", words: "MUNIRATHINAM & KALAVATI NILAYA on a dark board hung on two rods under the canopy." }
      ]},
      { key: "light", title: "Lighting mood", note: "Shown on Kovil Stripe. All warm white; the V11 book has the fitting list for each pick.", items: [
        { code: "Graze", title: "Graze", img: ["V11", "N05_GRAZE.png"], why: "Low lights wash up the wall texture; the most dramatic.", words: "At dusk, warm low lights graze up the wall texture and small spots glow in the canopy." },
        { code: "Welcome", title: "Welcome", img: ["V11", "N05_WELCOME.png"], why: "Seat glow, path markers and gate spots; the everyday evening.", words: "At dusk, a warm glow under the seat, three low markers along the walking strip and small spots over the gate." },
        { code: "Quiet", title: "Quiet", img: ["V11", "N05_QUIET.png"], why: "Just the gate spots and one marker; the all-night setting.", words: "Late night, only the small spots over the gate and one low path marker are on." },
        { code: "Festive", title: "Festive", img: ["V11", "N05_FESTIVE.png"], why: "Every light on plus a row of oil lamps on the wall top.", words: "Festival night: every light on and a row of small oil lamps along the wall top." }
      ]}
    ]
  }
};
