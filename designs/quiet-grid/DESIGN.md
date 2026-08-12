# The Quiet Grid — Zurich Modern (Round 2)

## Concept
Swiss typographic rigor placed in service of grace. The page is built like a finely set book on warm ivory paper: a perceptible 12-column grid, hairline rules, a visible "spine" line in the works section, and asymmetric placements that let each artwork stand alone with generous margins — one work at a time, as in her print materials. The rigor is warmed until it feels intimate: sepia-toned imagery on an ivory ground, oldstyle serifs, humane copy at reading sizes, and colour that enters only through the works themselves — the page begins in black-and-white photography and ends in vivid colour, mirroring the arc of her artist's book (Breath → Becoming → Thresholds → Light).

## Round-2 changes (what was fixed and warmed)
- **Mid-scroll smear — cause and fix.** The round-1 header was 88%-opaque ivory with `backdrop-filter: blur(9px)`; any artwork scrolling beneath it re-surfaced as a blurred band inside the bar (clearly visible over *Maternal Sleep* at ~25% scroll). The header is now fully opaque ivory with a single hairline — nothing beneath it can ever paint through, deterministically. The index preview is additionally `visibility:hidden` unless hovered and sits at `z-index` *below* the header, so no fixed element can leak into any render.
- **The tender plate.** For one intimate photograph — *Maternal Sleep* — the grid visibly gives: the movement's spine hairline disappears behind a warm field (`#EDE4D0`), the plate sits centred and symmetric in an otherwise asymmetric system, with a centred vermilion tick, caption, and the movement's second aphorism as a Cormorant-italic inscription. It arrives as a pure slow fade (no travel) — the page holds its breath once.
- **Coda.** The book's closing line ("To make is to attend to what is changing…") set centred in Cormorant Light italic with a centred vermilion tick, as a quiet cadence before the dark colophon.
- **Warmer movement openers.** The opener notes changed from letterspaced uppercase sans to lowercase EB Garamond italic (matching the section-head notes), phrased to break without widows; the sans stays as the instrument voice in "Movement 01" labels, captions' data and the index. Ghost numerals unchanged.
- **More air around aphorisms** (larger row gaps, wider measure in movement 01 where the aphorism now holds its own row, deeper space under the hairline).
- **Werkverzeichnis refinements.** Roomier row rhythm (13px), hover state = warm row tint + № and title in vermilion, adjacent "Untitled" rows disambiguated with quiet parenthetical working descriptors in small sans ("self-portrait with plant shadow", "portrait in a bucket hat", "fragmented composition"; own line on mobile). The preview: delegated hover on the tbody (image swaps between rows with zero hide/show churn — no boundary flicker; it hides only on leaving the table), position clamped below the header and inside the viewport, soft ink shadow for physical presence. Verified by scripted hover tests (clamp, sweep opacity 1.0, hide on leave).
- **In-between widths.** A dedicated 981–1200px rule set (margin column, title/desc spans, tender field symmetric at 3/11, tempo table) — verified at 1100 and 900 at multiple scroll positions.

## Type system
- **Display:** Cormorant Garamond Light (300) — very large, tight-leaded, one italic word ("perfection."); Cormorant italic reserved for exactly three moments: the hero's italic word, the tender inscription, the coda. Movement numerals in oldstyle figures at ~16% ink.
- **Body:** EB Garamond 400 (italic for aphorisms, notes, captions' titles).
- **Instrument:** Inter 400/500 at 10–11px, letterspaced uppercase — wayfinding, captions' data, the index table, recognition years. Huge fine serif against tiny precise grotesque is the identity.

## Palette
- Ivory ground `#F3EFE6` · tender field `#EDE4D0` (one warm plate only) · Ink `#1C1814` · muted ink `#5F584A` · hairlines at 9–16% ink.
- **One accent:** vermilion `#C0361F` — marks only: interpuncts, caption ticks, hover/focus states, kicker and coda dashes.
- **One exception:** a single hand-wavering **gold** hairline (`#A8863C`), an SVG seam that draws itself under "golden seams" — the only gold on the site (verified: one `.gs` element, one `var(--gold)` use).
- Footer/colophon inverts to near-black `#17130F` as a closing bass note, with the large-set email.

## Layout / grid
12-column grid, max 1344px. Left three columns act as a book margin (aphorisms, the spine hairline at 25%); works occupy asymmetric spans that stagger vertically so whitespace is the primary material. Every section opens with a hairline rule + small-caps label left, italic note right. The works index is a pure type table (№ / Work / Year / Medium), Werkverzeichnis style. The single symmetric interruption is the tender plate.

## Motion language
Slow, physical, quiet — all on `cubic-bezier(.22,1,.36,1)`: staggered settle on arrival; vertical wipe for the hero image; 18px rise-and-fade scroll reveals; the tender plate's long pure fade; the gold seam drawing in when the kintsugi sentence enters; underlines drawing from the left; a damped cursor-following index preview (hover-capable pointers; undamped but functional under reduced motion); live Zürich clock. Under `prefers-reduced-motion` every animation and transition is removed and all content is fully visible (verified with emulated reduce: zero hidden reveals, seam pre-drawn). The page is fully legible without JS.

## Extending to a full site
One template grammar: ruled section head + margin column + asymmetric plates. **Works** becomes four movement pages (each may hold one tender plate at most); the **Index** becomes the all-works page whose rows link to plate views; **About** gains the full record; a **Book** page presents the four movements as a paged reader ending in the coda; **Contact** keeps the dark colophon. The red stays an accent-only ink, the gold seam appears exactly once per site, photography pages stay monochrome while works-on-paper pages carry the colour.
