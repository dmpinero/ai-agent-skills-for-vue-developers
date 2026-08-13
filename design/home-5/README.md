# home-5 — Key Card

**Colors**: `#332B4A` slate-plum (bg) · `#00A8A8` iridescent teal · `#7B4BFF` violet · `#C6CBD4` foil silver · `#FBFAF7` warm white.
**Type**: display Syne 700/800 (headings) · body Manrope (paragraphs) · utility Kode Mono (masked key, labels, tool tags).
**Layout**: fixed split diptych — a pinned key-card object occupies the left 42vw for the whole page while the right 58vw scrolls the narrative past it; no section ever spans the full page width.
**Signature**: a tilt-reactive embossed key card showing the masked `x-api-key` value, with an iridescent foil sweep that tracks the cursor and a status light that goes live after a link is cut.

## Brainstorm & self-critique

Who lands here: someone deciding whether to trust a shortener with real ownership semantics — every create/list/patch/delete gated by a key, nothing anonymous. In the first ten seconds they need to understand that gate isn't a limitation to route around, it's the whole model: links belong to a key, not a session or a cookie. Proof over promise again: the card literally shows the header name (`x-api-key`) and the alternate `Bearer` form rather than abstract "secure" language. Noise I avoided: a fabricated cardholder name would read as a fake testimonial, so the card's fields are the real header/scope/alt-header facts instead of a person — nothing invented that isn't in the brief.

I picked the access-card object because "your key is your card" gives ownership a physical referent, and it lets soft-delete become "archived, not destroyed" instead of a vague bullet. Checked against the anti-clusters: plum/teal/violet keeps this far from cream-serif and near-black-plus-accent; the diptych risked reading as a generic "image left, copy right" template, so the signature had to be interactive (tilt + foil sweep + a status dot that lights only after the user actually cuts a link) rather than a static graphic. Honest weak point: the fixed diptych has to collapse to a stacked layout under ~820px to stay usable, which sacrifices the "always-visible card" premise on exactly the devices most likely to load this page first — a compromise made for the 360px floor, but worth flagging.
