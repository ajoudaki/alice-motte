# The Edition of Movements

## Concept
The website is a fine printed edition of Alice's book, read as a slow gallery walk. One arrives at a title page whose table of contents *is* the navigation — I Breath · II Becoming · III Thresholds · IV Light — turns past an epigraph leaf and a tissue-guarded frontispiece, reads her statement, then walks the four movements as rooms: warm ivory monochrome opens the visit, graphite bridges into the first blue ink, a long gradient doorway walks you down into a literal dark room for Thresholds, and a second doorway walks you back up into a sunlit room where colour finally sings. Aphorisms stand alone between rooms as interstitial breaths; each movement's second aphorism hangs inside its room as a whisper. The edition closes with an envoi, notes, an editions leaf and a colophon. Scroll is entirely native; the drama is pacing, scale and light.

## What was kept from each base — and what was cut
**From The Paper Edition:** the plate discipline (every work a numbered plate, Pl. 1–15, sized by orientation, hairline plate-mark, gold number + italic title + letterspaced medium), the ceremonial tracked-caps title page, the drop-cap statement with hanging margin labels, recto/verso drift off an imaginary spine, the tissue-guard frontispiece, self-drawing hairlines, the envoi/colophon end-matter, and the *living folio* — now relocated (see Navigation).
**From Four Movements:** the four-movement arc as the homepage's whole shape, the TOC-as-navigation rows with theme keywords, the interstitial aphorism breaths, the dark room and the monochrome → colour sequence, the kintsugi-gold seam as the page's connective tissue, and the numeral rail with progress seams.
**Cut:** the rubric red (two accents would compete — and gold is *her* metaphor: "I treat my scars as golden seams"); Cormorant Garamond (one serif voice is enough); the duplicate About/statement (statement is now the preface "On Grace", biography lives once in end-matter Notes); the separate "Begin" plumb line (the contents rows are the invitation); hard background cuts (every light change is now a walked gradient).

## Navigation — one system
The contents rows on the title page are canonical. Everything else is the same object restated:
- **The living spine** (fixed left, ≥1140px): the contents' numerals I–IV joined by three hairline seams that fill with gold as the edition is read — the kintsugi seam drawn in real time. The current movement's numeral is gold; hovering reveals its name; numerals are anchors. Beneath a small gold printer's mark, the Paper Edition's folio lives on as a vertical label naming the current leaf (Title page · Frontispiece · On Grace · Breath … Colophon), crossfading as you move. One fixed object: tracker, progress and nav agree by construction.
- **The contents leaf**: the running head carries only "Contents" and "Enquiries" at every width (nothing is hidden on mobile). "Contents" opens a full-screen ivory leaf — the same I–IV rows plus end-matter (On Grace, Notes, Editions, Colophon) — closing on choice or Escape. Without JS it falls back to the title-page contents anchor.

## Type system
- **EB Garamond** — the single serif voice (continuity with her print materials): 500 tracked caps for the name; 400 at 19px/1.68 for prose; italics for epigraph, aphorisms, whispers, chapter lines and plate titles; roman for room titles beside a small gold numeral; a drop cap opens the statement.
- **Lato** — all wayfinding: 9–10.5px letterspaced caps for nav, kickers, plate numbers, captions' medium lines, folio, legal. Two families; the other available faces are deliberately unused.

## Palette
Paper `#f5f0e5` · sunlit paper `#f7efdf` (IV) · night `#161419` (III) · colophon `#ede6d6` · ink `#221d16` with soft/mut steps; pale equivalents on night. **Kintsugi gold `#96722f`** (night: `#c5a263`) is the one colour — numerals, seams, plate numbers, pull-quote rule, hover states — never surfaces. All other colour is the works', released in sequence: B&W → graphite → blue/teal → darkness → red and full colour. A 5%-alpha SVG grain gives the ground a surface.

## Light, and the dark room
Where the light changes, you walk: two ~94vh gradient doorways (paper → night before III, night → sunlit before IV) carry their movement's aphorism inside the dark zone; the envoi eases sunlit back to paper and the colophon deepens gradually. Header and spine crossfade to pale chrome while inside the dark passage. On the night ground every plate receives a whisper of lift — a pale hairline frame plus a faint radial wash of gallery light behind the mat — so a vignetted work like *Dignity* always keeps a readable edge.

## Layout
Reading column 620px; plates in a 1060px measure, sized by orientation (landscape 760 / square 560 / portrait 430 / small 390) and drifting ±~10vw recto/verso, collapsing to centred <1024px. Movement heads: kicker, gold numeral + room title, italic chapter line, self-drawing rule. In Light, three small watercolours hang as a staggered vitrine before the folded-paper butterflies close the room. Margin labels hang left of the prose column ≥1150px. Verified at 1440 / 768 / 390.

## Motion
"Paper coming to rest": 16px rise + fade over ~1.1s on `cubic-bezier(.16,.84,.28,1)`, staggered on the title page; hairlines and seams draw themselves; the tissue guard lifts off the frontispiece; the spine's seams fill continuously with scroll and the folio crossfades; the dark-room chrome change is the only other event. No parallax, no scroll-jacking. `prefers-reduced-motion` removes every transform, transition and the tissue entirely; content is fully visible without JS.

## Extending to the full site
The spine generalises: interior pages keep the running head, contents leaf and folio, with the rail reduced to a one-numeral place-mark. **Plates** becomes an Index of Plates — all 29 works as a typographic table (number, title, medium) doubling as navigation — with single-plate pages (image at rest, caption, edition formats, "available on request" enquiry link). **The Book** presents the movements with their chapter texts in full; **Notes** and **Colophon** already exist as end-matter. Night ground stays reserved for Thresholds contexts, so it remains an event, not a theme. Untitled works are shown under the artist's working titles, consistently; commerce stays inquiry-based.
