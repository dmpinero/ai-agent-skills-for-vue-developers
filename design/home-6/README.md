# home-6 — Nameplate

**Palette:** cast concrete `#B8B5AE` (walls/base), aggregate `#8A877F` (page ground, alt-bay panels), wayfinding cobalt `#1B4FD8` (links, CTA, active bay), safety yellow `#F2C500` (hazard-stripe dividers, error/example tags), dark bronze `#3A3128` (headline ink, engraved plate body).

**Type:** display Unbounded (headlines, wordmark) · body Figtree (paragraph copy) · utility Spline Sans Mono (codes, labels, table data).

**Layout:** a horizontal corridor of five numbered signage bays — vertical scroll drives `translateX` on a sticky track — that collapses to plain stacked document flow below 768px or under `prefers-reduced-motion`, per the hard requirement.

**Signature:** the alias field mills live into a bronze nameplate slab (chamfer ring, inset engraving shadow, per-keystroke dust speckles) as you type, resolving into `placa.ar/r/<code>` on submit.

## Brainstorm / self-critique

Who arrives: someone who wants a link that behaves like a real object — a builder with an API key, or someone naming a link meant to be seen (a sign, a card, a slide). In ten seconds they need: this is a working tool with real redirects and real click counts, not a landing-page promise, and naming your own alias is the point, not an upsell. Proof it's real: the exact auth header, the 302 mechanics, the five actual MCP tool names. Noise to cut: pricing, fake logos, comparison tables, vague "blazing fast" adjectives — none of that is in the product facts, so none of it appears.

I diverged from "slug." by keeping the world architectural/material (concrete, bronze, wayfinding) instead of ink-and-paper/ticket-stub, and by making naming — not generation — the hero act. I avoided the three AI-default clusters: no warm-cream serif, no near-black-plus-one-accent (background is mid-tone concrete, not black), no zero-radius newspaper columns. The bay numbers risk reading like the forbidden 01/02/03 sequence, but I judged it earned: real corridor signage is numbered, so it's diegetic wayfinding, not decorative process-labeling — still, it's the weakest justification in the piece and I'd stress-test it first if someone pushed back. Biggest honest risk: the scroll-jacked horizontal corridor is a real UX cost (nested scroll inside tall bays can feel sticky) traded for a distinctive spatial metaphor — the mandatory vertical fallback is what makes that risk acceptable rather than reckless.
