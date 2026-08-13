# Proposal: landing-design-directions

## Intent

The shipped landing direction ("slug.": ink `#0B0F14` + single cyan `#00E5FF` accent, perforated ticket stub, Space Grotesk/IBM Plex Sans/JetBrains Mono) sits inside the `frontend-design` skill's second AI-default cluster — near-black plus one bright accent. We committed to it without a real comparison set, so we cannot tell whether it is the right identity for this product or just the default a model reaches for. This change produces six deliberately divergent homepage mockups so the choice becomes a comparison, not a guess.

Four agents build the six variants in parallel. Parallel agents cannot see each other's output, so diversity must be pre-assigned as named territories rather than left to organic divergence — that assignment is the substance of this proposal.

## Scope

### In Scope

- Six self-contained static mockups at `design/home-1/` … `design/home-6/`, one per assigned territory.
- Six named design territories with fixed palette, type pairing, layout paradigm, signature element, and copy angle (below).
- Territory-to-agent assignment for four parallel build agents.
- A shared verbatim product briefing every build agent receives before designing.
- A file/folder contract and a hard write boundary per agent.

### Out of Scope

- Backend wiring of any kind. No `fetch`, no XHR, no real endpoint. The public demo-create endpoint assumed by the original brief does not exist on this branch (it is stashed on `main`); any "shorten it live" moment is simulated client-side with a plausible fake code.
- Nuxt/Vue integration, routing, components, Nuxt UI, Tailwind, or the global `app/assets/css/main.css` layer.
- Porting any winner into `app/pages/index.vue`. That is a separate change, after a winner is picked.
- Rewriting, replacing, or deleting the shipped "slug." direction. This is a comparison spike.
- Changing anything under `server/`, `app/`, `nuxt.config.ts`, or `package.json`.
- Rate limiting, auth changes, or new product capability of any kind.

## Capabilities

### New Capabilities

- `landing-design-mockups`: the six static mockups as reviewable artifacts — folder/file contract, per-variant territory adherence, AI-default-cluster avoidance, product-fact grounding, no-network rule, and the shared accessibility floor.

### Modified Capabilities

None. This change adds no runtime behavior and modifies no existing spec.

## The six territories

Every territory is deliberately outside all three AI-default clusters: (1) warm cream + high-contrast serif + terracotta, (2) near-black + one bright accent, (3) broadsheet/hairline/zero-radius newspaper columns.

### home-1 — Switchboard

- **Palette**: enamel green-black `#2E3A34`, panel `#4C5D52`, brass `#C9A227`, bakelite ivory `#E8E2D0`, jack-tip red `#D24A2A`.
- **Type**: display Archivo Narrow (industrial signage), body Public Sans, utility Cutive Mono.
- **Layout**: full-width horizontal *rails* — the page is a stack of patch-bay rows read left→right along each rail. No card grid, no vertical section stack.
- **Signature**: the **patch cable** — an SVG bezier cord physically connecting the source-URL jack to the `/r/:code` jack, re-routing on hover. Plugging in *is* shortening.
- **Copy angle**: the redirect as physical routing. Lead with what actually happens at `/r/:code` — a real 302 hop, the count ticking, the destination answering.

### home-2 — Transcript

- **Palette**: saturated violet `#2A1B54`, deep indigo `#1A1033`, lilac `#B49CFF`, coral `#FF8A7A`, sulfur `#F5D547`.
- **Type**: display Fraunces (wonky/soft axis), body Work Sans, utility Martian Mono.
- **Layout**: one vertical column of asymmetric conversational turns — agent left, human right-indented. There are no "sections"; features surface as turns inside the dialogue.
- **Signature**: the **inline tool-call block** — an MCP invocation (`create_short_link { … }` → result) rendered mid-transcript and typed out on scroll. Five tools, five turns.
- **Copy angle**: the MCP-agent angle in the agent's own voice. Never leaving the editor: ask, tool runs, link exists.

### home-3 — Records Office

- **Palette**: card stock blue-grey `#DCE3E8`, paper `#F7F9FA`, ink navy `#243447`, oxblood stamp `#7A2E39`, filing green `#3F7D6E`.
- **Type**: display Familjen Grotesk, body Karla, utility DM Mono.
- **Layout**: **z-layered tabbed cards** — overlapping records with protruding index tabs; content is depth-ordered and selected, not scrolled past. The one variant whose primary axis is depth.
- **Signature**: the **rubber stamp** — off-register CREATED / AMENDED / RETIRED impressions that thunk onto a record as it moves through its lifecycle.
- **Copy angle**: the full CRUD lifecycle. A link is a record: amend the destination without breaking the code, retire it and it stays in the archive (soft delete, `?archived=1`).

### home-4 — Riso Poster

- **Palette**: cool paper `#E9EAE4`, riso blue `#0078BF`, fluorescent pink `#FF48B0`, riso yellow `#FFE800`, overprint plum `#4A2B63`.
- **Type**: display Anton (poster numerals), body Epilogue, utility Azeret Mono.
- **Layout**: **poster-scale off-axis composition** — a few very large, deliberately unbalanced blocks bleeding off the edges; scroll moves between printed plates rather than through a section stack.
- **Signature**: **overprint misregistration** — every element printed twice in two inks offset 3–4px, multiplying where they cross; hover re-registers the plates. Anchored by one halftone click-count numeral at poster scale.
- **Copy angle**: click tracking and the afterlife of a link. `click_count`, `last_clicked_at`, every hop counted.

### home-5 — Key Card

- **Palette**: slate-plum `#332B4A`, iridescent teal `#00A8A8`, violet `#7B4BFF`, foil silver `#C6CBD4`, warm white `#FBFAF7`.
- **Type**: display Syne (700/800), body Manrope, utility Kode Mono.
- **Layout**: **fixed split diptych** — left half is a pinned, always-visible card object; right half scrolls the narrative past it. No full-width sections at all.
- **Signature**: the **embossed key card** — tilt-reactive, raised characters showing a masked API key, with an iridescent foil sweep that tracks the cursor.
- **Copy angle**: authenticated ownership. There is no anonymous shortener here — every create, list, patch, and delete is gated by `x-api-key`/Bearer, and links belong to a key.

### home-6 — Nameplate

- **Palette**: cast concrete `#B8B5AE`, aggregate `#8A877F`, wayfinding cobalt `#1B4FD8`, safety yellow `#F2C500`, dark bronze `#3A3128`.
- **Type**: display Unbounded (wide geometric), body Figtree, utility Spline Sans Mono.
- **Layout**: **horizontal corridor** — vertical scroll maps to sideways travel through a sequence of signage bays. The only variant with a horizontal primary axis (with a vertical fallback under `prefers-reduced-motion` and below 768px).
- **Signature**: the **engraved nameplate** — the alias input mills live into a concrete slab (chamfer, inset shadow, dust), cutting `/r/<your-alias>` in front of you. Simulated, no network.
- **Copy angle**: the custom alias. Naming is the act — optional `code`, 3–32 characters, or the system names it for you.

### Cross-variant guard rails

- No variant may pair a base darker than roughly L\*20 with exactly one accent hue. Every dark-base variant carries at least three distinct hues.
- No variant may reuse Space Grotesk, IBM Plex Sans, or JetBrains Mono (the shipped direction's faces), and no display face may be shared across variants.
- No variant may fall back to hairline-ruled newspaper columns, and no variant may use a cream base with a high-contrast serif display and a terracotta accent together.

## Agent assignment

Pairs are chosen to be maximally distant on base value, layout axis, material metaphor, and copy angle, so a single agent's two outputs cannot visually rhyme.

| Agent | Builds | Why this pair is safe |
|-------|--------|-----------------------|
| A | `home-1` Switchboard + `home-5` Key Card | Dark analog enamel/horizontal rails vs. iridescent plastic/pinned diptych; routing vs. ownership. |
| B | `home-2` Transcript + `home-4` Riso Poster | Saturated violet screen-native column vs. off-white printed off-axis poster; agent dialogue vs. click statistics. |
| C | `home-3` Records Office | — |
| D | `home-6` Nameplate | — |

## Shared briefing (verbatim to every build agent)

> **Product facts. Ground everything you write in these; do not invent capabilities.**
> This is a real, working URL shortener, not a fictional brief. Authenticated URL shortening with an optional custom alias via `POST /api/short-links`, protected by an API key (`x-api-key` header or `Authorization: Bearer`). Real tracked 302 redirects at `/r/:code`, which increment a click count and record a last-clicked timestamp. A full authenticated CRUD lifecycle: list, get, patch, and soft-delete. And a live MCP server exposing five short-link tools — create, get, list, update, delete — so agent clients such as Claude or Cursor can manage links without leaving the workflow. That MCP capability is the one genuinely distinctive thing this product has; find your own way to communicate it rather than copying anyone else's framing. A separate, unrelated "MCP servers directory" feature also exists in this repository — do not conflate it with the short-link MCP tools in your copy. No public or anonymous create endpoint exists, and no rate limiting exists: any "shorten it live" moment you design must be simulated entirely in client-side JavaScript with a plausible-looking fake code, never a real network call.
>
> **Before you touch any visual execution**, brainstorm independently and in your own words what actually belongs on this product's homepage given those facts: who arrives, what they need to understand in the first ten seconds, what proves the product is real, and what is noise. Write that brainstorm down first. Only then apply your assigned territory.
>
> **The direction you are diverging from** is "slug.": ink `#0B0F14` background, `#00E5FF` cyan links, `#FF7A1A` warm accent at the moment of generation, `#F5F3EE` paper inside the result card only, Space Grotesk / IBM Plex Sans / JetBrains Mono, a perforated ticket-stub signature, MCP-led copy, and a 01/02/03 justified sequence. It is not in this branch's code — you cannot discover it by reading files. Do not land near it, and do not land in any of the three AI-default clusters named in the `frontend-design` skill.

## File contract

```
design/home-N/
├── index.html   # required — fully self-contained
└── README.md    # required — ≤40 lines: token system + self-critique
```

- `index.html` is self-contained: all CSS in one inline `<style>`, all JS in one inline classic `<script>` (not `type="module"` — ES modules are blocked over `file://`). Optional locally generated SVG may live in `design/home-N/assets/`.
- **Justification for single-file**: the whole point of the spike is opening six tabs off `file://` and comparing. One file per variant removes relative-path and module-CORS failure modes, guarantees zero shared surface between parallel agents, and makes deletion or promotion of a variant a single-path operation.
- Web fonts may be loaded via a single Google Fonts `<link>`, but every `font-family` declaration must carry a real local fallback stack so the design degrades legibly offline.
- `README.md` records the 4–6 named hex values, the type roles, the layout concept in one sentence, the signature element, and one honest paragraph of self-critique against "would this be the generic default for a similar brief."
- **Hard boundary**: an agent may write only inside the `design/home-N/` folders assigned to it. Never any other path — not `app/`, not `server/`, not `openspec/`, not another agent's folder, not the repo root.
- **Quality floor** (all six): readable down to 360px, visible keyboard focus, `prefers-reduced-motion` respected, no real network requests beyond the font `<link>`.

## Approach

Static, self-contained folders — chosen in exploration over routed Nuxt pages. They match the requested naming literally, give each parallel agent a structural write boundary, cannot break `nuxi typecheck` or `pnpm build` (the only enforced CI gates), avoid bleed from the global forced-light `main.css` layer, and carry zero risk to the in-flight stashed dashboard work under `app/`.

Territories are pre-assigned rather than left to emerge, because four agents running in parallel have no way to observe each other and would otherwise converge.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `design/home-1/` … `design/home-6/` | New | Six self-contained static mockups, one per territory. |
| `openspec/changes/landing-design-directions/` | New | Proposal, specs, design, tasks for this change. |
| `app/`, `server/`, `nuxt.config.ts`, `package.json` | Untouched | Explicitly out of scope. |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Parallel agents converge despite instructions | Medium | Territories, palettes, faces, layout axes, and copy angles are pre-assigned and mutually exclusive; cross-variant guard rails are explicit. |
| An agent wires a real `fetch` to the non-existent demo endpoint | Medium | "Simulated client-side, never a real network call" appears in the shared briefing and in the file contract's quality floor; verifiable by grepping for `fetch(`/`XMLHttpRequest`. |
| A territory reads as a costume rather than a considered direction | Medium | Each `README.md` requires a written self-critique; the shared briefing forces a content brainstorm *before* visual execution. |
| Google Fonts unavailable offline degrades a variant | Low | Mandatory local fallback stacks in every `font-family`. |
| An agent writes outside its folder and collides | Low | One-folder-per-agent hard boundary; no shared file exists to collide on. |
| Horizontal-scroll (`home-6`) hurts usability | Low | Vertical fallback required under `prefers-reduced-motion` and below 768px. |
| Six mockups exceed the 400-line review budget | High | Expected and acceptable for a net-new spike touching no existing code; `sdd-tasks` should forecast slicing per variant or accept a documented `size:exception`. |

## Rollback Plan

Delete the `design/` directory. Nothing else is touched: no imports, no routes, no build config, no dependencies, no existing file. `nuxi typecheck` and `pnpm build` are unaffected before and after.

## Dependencies

- The `frontend-design` skill must be loaded by every build agent (project path `.claude/skills/frontend-design/SKILL.md`; fall back to `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/skills/frontend-design/SKILL.md` if the project path is a broken symlink).
- Network access at view time for Google Fonts (optional — fallback stacks cover its absence).

## Success Criteria

- [ ] Six folders exist, each with a self-contained `index.html` and a `README.md` carrying a token system and a self-critique.
- [ ] Each variant matches its assigned territory's palette family, type pairing, layout paradigm, and signature element.
- [ ] No two variants share a base value family, a display face, a layout axis, or a copy angle — and none matches the "slug." direction.
- [ ] No variant lands in any of the three AI-default clusters.
- [ ] Zero real network calls beyond a font `<link>`; any "shorten it" interaction is simulated.
- [ ] Every variant is readable at 360px, keyboard-focusable, and honors `prefers-reduced-motion`.
- [ ] All six open correctly from `file://` with no console errors.
- [ ] No file outside `design/` and `openspec/changes/landing-design-directions/` is modified.
