# home-1 — Switchboard

**Colors**: `#2E3A34` enamel green-black (bg) · `#4C5D52` panel · `#C9A227` brass · `#E8E2D0` bakelite ivory · `#D24A2A` jack-tip red.
**Type**: display Archivo Narrow (rail headings, labels) · body Public Sans (paragraphs) · utility Cutive Mono (codes, form fields, jack labels).
**Layout**: the page is a stack of full-bleed horizontal rails, each read left-to-right like a row of a patch bay, never a centered card grid.
**Signature**: an SVG patch cable physically bridging the URL jack to the `/r/:code` jack — plugging in the cable is the act of shortening, and it sways/reroutes on hover.

## Brainstorm & self-critique

Who lands here: a developer sizing up a real shortener with a working API and click tracking, or someone who heard "it has MCP tools" and wants to see what that means concretely. In the first ten seconds they need: this actually redirects (302, not a landing page), it has a real technical surface, and there's one genuinely unusual capability (agent-driven CRUD via MCP). Proof beats claims — hex-exact facts like the header names and the 302 do more work than adjectives. Noise to cut: fake logos, "blazing fast" filler, invented pricing — this is a small real project, not a funded SaaS, so I kept every claim traceable to the given facts and labeled the one sample metric explicitly as static.

I chose the switchboard because "route a URL to a destination" maps literally onto physical line-patching, letting the redirect mechanics (302, click count, last-touch) become diegetic content instead of a marketing list. Checked against the anti-clusters: the dark-green base risked reading as "near-black + one accent," so I forced three non-background materials (panel, brass, ivory) into constant use rather than letting brass carry it alone. I replaced a numbered 01/02/03 sequence with patch-panel row IDs (A1/A2/A3), which are diegetic to a real patch bay rather than a generic device. Weakest spot: the cable-reroute interaction is the one genuinely novel motion here, and on very narrow screens it collapses to a static line — a fair trade for the 360px floor, but it's the piece most worth prototyping further before committing.
