# The Golden Seam — design direction for alicemottemunoz.com (round 2)

## Concept
Her own sentence is the architecture: *"I treat my scars as golden seams, employing a kintsugi ethos."*
One continuous hairline of matte gold — a repair, not an ornament — runs from the top of the page to the
last line of the footer. It draws itself just ahead of the visitor as they scroll, and it ends by becoming
the underline of her e-mail address, then simply stops — answered directly beneath by her book's closing
line: "Becoming is not an arrival. It is a practice of attention."

**The inviolable rule (round-2 discipline): the works are never touched.** Every artwork appears whole,
with its own edges, uncropped and unsplit. The fracture vocabulary belongs exclusively to layout, margins,
rules and type. Where the seam meets a work it passes **behind** it (plates carry a higher paint order than
the seam) and re-emerges below — the work sits *across* the seam, intact, the way a body sits across a scar.

## The fracture vocabulary (layout/type only, used exactly five times)
1. The wordmark: "Motte-Mu | ñoz" is cracked by the seam; on load its right piece settles 1.5×3px into
   place over 1.9s — the one slow settle on arrival.
2. The statement's two columns slip 64px out of alignment across the seam.
3. The dark passage's **top edge** steps 64px where the seam enters (ivory notch).
4. Its **bottom edge** steps 84px where the seam exits (the seam rides both risers exactly).
5. Inside the dark, Dignity's caption is sheared 3.2em up its own axis.

## Seam presence (round-2: one notch stronger, still a scar, never jewellery)
- Deeper matte umber `#9E7C3C` (was `#A98849`), stroke 1.35 (was 1.15) — clearly legible on ivory,
  quiet on the dark ground.
- **Repair moments**: at five points (below the wordmark crack, mid-statement, the dark interlude,
  above the contact block) the seam thickens briefly to a 2.8px stitch — pooled lacquer, extracted from
  the same path so it never reads as a separate ornament. Each fades in once the seam has passed it.
- Two small branch offshoots (wordmark crack; the dark interlude) grow after the main seam passes.

## The dark passage and its exit (was "expressive but lonely")
Thresholds is a full-bleed near-black band; Dignity, Passing and Suspended Figures hang whole inside it,
the seam running a straight quiet plumb at .36 of the viewport, disappearing behind Dignity and returning.
After the last plate comes **a beat of pure dark**: the interlude — small caps "On leaving the threshold",
the aphorism "Orientation changes when certainty gives way.", and beside it the seam's most deliberate
repair (thickened stitch + branch). Only then does the boundary step and the seam travel — now short and
purposeful — into IV · Light.

## Seam-map (right edge, legible without hover)
A miniature of the seam itself: a fixed vertical hairline rail with four stations. Persistent roman
numerals I–IV (left of the rail) and persistent small vertical labels (right of the rail) name each
movement at all times; the rail **fills with gold as the page's seam draws** — scroll position is read on
the map the way progress is read along the real seam. Total width ≈ 46px inside the right margin, so it
never collides with wide plates at any width ≥ 900px; below 900px it retires (the seam itself remains the
wayfinding). Active station: gold numeral, ink label, gold tick. Colours invert over the dark passage.

## Biography / recognition (brought to plate-level care)
About is set as two hanging structures across the seam:
- Left (measure 47–52ch): caps label, a larger-leading first paragraph, one supporting paragraph, then
  **Formation** — four hairline-ruled rows, institution / discipline, from the verbatim biography.
- Right: **Selected recognition** — seven year-hung hairline rows (Lato year, italic honour, roman venue;
  Trinity Buoy Wharf carries its "selected from 1,801 submissions" as a small-caps subline), then
  **Collections & commissions** as three further rows. Nothing invented; everything from the pack.

## Structure (the book's arc, B&W → colour)
Arrival → Statement → I · Breath → II · Becoming → III · Thresholds (dark passage + interlude) →
IV · Light → About / Recognition → Contact. The site performs "Light is not an escape from difficulty;
it is something discovered through it."

## Type system
- **EB Garamond**: display name clamp(54–106px), body 18/1.7, italic aphorisms 23–30px, the large
  "Grace" statement 30–46px, recognition rows 16.5px.
- **Lato 300** small caps, wide tracking: wayfinding, catalogue numbers, media lines, years, the tagline.
  Two families total.

## Palette
| role | value |
|---|---|
| ivory ground | `#F2EEE5` |
| ink | `#211E19` · secondary `#716B5F` · hairlines `#DAD4C5` |
| seam gold (matte, umber-leaning) | `#9E7C3C` · on-ink accents `#8A6F3A` |
| dark passage | `#171410` · text `#E8E2D4` / `#99917E` |

## Layout / grid
12 columns, 24px gutters, 7vw margins. One work per row, hung asymmetrically, never centred, never a card
grid; each caption sits across the seam from its work. Every row the seam travels through reserves a full
empty column track (~105px at 1440) for it — the seam never strikes text. The stepped band edges are
ivory patches, not clip-paths, so the plates keep their paint order above the seam (works whole, always).

## Motion language
- The seam draws with scroll (stroke-dashoffset, lerp, tip ~82% down the viewport); wavering between
  waypoints, exact at corners and behind works. Branches and repair-stitches appear once passed.
- On load the wordmark's right shard settles once, slowly (1.9s, soft physical easing).
- Content fades up 16px with slight stagger. The map rail fills with scroll. Nothing else moves.
- `prefers-reduced-motion`: seam fully drawn, stitches and branches shown, shard pre-settled,
  reveals instant. Verified.

## Mobile (≤820px)
The seam runs a 11–14px left gutter (content margin 6.8vw, ≥15px clearance, verified at 390 and 768);
after the wordmark crack it reaches the gutter through a single clean shear in the whitespace beneath the
name. Band steps compress to 48/64px. The email underline ending survives intact.

## How the full site extends this
The seam is the sitewide spine. Works-index pages (one per movement, reachable from the map) thread one
stretch of it between thumbnails; a Work detail passes it beside the plate with edition details
("available on request") set across it; Book presents the four movements as one seam-drawn scroll;
About/Contact reuse the email-underline ending. Page transitions hand the seam off at the viewport edge —
it never restarts, it continues. All content is from the verified pack; nothing invented.
