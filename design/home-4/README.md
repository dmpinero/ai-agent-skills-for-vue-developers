# home-4 — Riso Poster

**Colors**: `#E9EAE4` paper (bg), `#0078BF` riso blue, `#FF48B0` fluorescent pink, `#FFE800` riso yellow, `#4A2B63` overprint plum (text/footer).

**Type**: display Anton (poster numerals, plate headlines) · body Epilogue (lede copy) · utility Azeret Mono (labels, colophon, table data).

**Layout**: four full-height "plates" the visitor scroll-snaps between, each an off-axis composition of a few oversized blocks bleeding past the edges, not a section stack.

**Signature**: overprint misregistration — every headline is printed three times (real plum text plus a blue and a pink duplicate, each offset 3-4px via `mix-blend-mode: multiply`), so overlaps multiply into a darker third color; hovering a plate re-registers the plates to zero offset. Anchored by one halftone-dotted click-count numeral (`1.248`, labeled as example) at poster scale.

## Brainstorm / self-critique

Who arrives: someone who already has a link and wants to know what happens to it after it's shortened — does it just sit there, or does the product actually tell you anything. In ten seconds they need: clicks are counted for real (not a vanity number), each hit stamps a timestamp, and redirects are genuinely live infrastructure (a real 302), not a spreadsheet row. Proof of realness: the exact field names (`click_count`, `last_clicked_at`), an honest note that redirects are public but creation needs an API key, and a fresh link's stats shown as zero/never rather than a fabricated "1,000 clicks!" Noise cut: no fake testimonials, no pricing plate, no MCP mention (that's home-2's angle, kept out to avoid the two territories rhyming).

Self-critique: paper-plus-ink is adjacent to newspaper cluster 3, but I pushed against it with poster-scale off-axis bleed instead of hairline columns, zero straight grid, and heavy color overprint instead of restrained hairlines — the opposite instinct. It doesn't collide with "slug." (no mono-only palette, no ticket stub, no cyan/orange). Honest weak spot: `mix-blend-mode: multiply` on stacked text can read faint on some displays/color profiles at small sizes — I kept misregistration to headline-scale type only, never body copy, to protect legibility, but a designer with more time would test it across more monitors before shipping.
