# Landing Design Mockups Specification

## Purpose

Six self-contained static homepage mockups (`design/home-1/` … `design/home-6/`) let a human compare divergent visual/copy directions against the shipped "slug." direction, decoupled from the running Nuxt app. Winner selection is future, out-of-scope work.

## Requirements

### Requirement: File and Folder Contract
The system MUST provide exactly six folders `design/home-1/` … `design/home-6/`, each with a self-contained `index.html` (inline `<style>`, inline classic `<script>` — never `type="module"`) and a `README.md` of at most 40 lines with that variant's token system and a self-critique.

#### Scenario: Opening a variant offline
- GIVEN `design/home-1/index.html` is opened directly via `file://`
- WHEN the page loads
- THEN it renders fully with no console errors and no blocked module/CORS requests

#### Scenario: README length
- GIVEN a variant's `README.md`
- WHEN counted
- THEN it is ≤40 lines and states the 4–6 named hex tokens, type roles, one-sentence layout concept, signature element, and a self-critique paragraph

### Requirement: Territory-to-File Mapping
Each folder MUST implement exactly its assigned territory's palette, type pairing, layout axis, signature device, and copy angle, per the table below.

| File | Territory | Palette anchor | Display face | Layout axis | Signature | Copy angle |
|---|---|---|---|---|---|---|
| home-1 | Switchboard | `#2E3A34`/`#C9A227` | Archivo Narrow | horizontal rails | patch cable | redirect as routing |
| home-2 | Transcript | `#2A1B54`/`#1A1033` | Fraunces | vertical dialogue turns | tool-call block | MCP agent's voice |
| home-3 | Records Office | `#DCE3E8`/`#7A2E39` | Familjen Grotesk | z-layered depth | rubber stamp | CRUD lifecycle |
| home-4 | Riso Poster | `#E9EAE4`/riso CMY | Anton | poster off-axis | overprint misreg. | click-count afterlife |
| home-5 | Key Card | `#332B4A`/`#00A8A8` | Syne | fixed split diptych | embossed key card | authenticated ownership |
| home-6 | Nameplate | `#B8B5AE`/`#1B4FD8` | Unbounded | horizontal corridor | engraved nameplate | custom alias |

#### Scenario: Territory adherence
- GIVEN `design/home-3/index.html`
- WHEN its CSS tokens, layout structure, and signature element are inspected
- THEN they match the Records Office row (blue-grey/oxblood palette, Familjen Grotesk, z-layered tabs, rubber stamp)

### Requirement: Hard Write Boundary
A build agent MUST write only inside its own assigned `design/home-N/` folder(s) and MUST NOT create or modify any file outside `design/` and `openspec/changes/landing-design-directions/`.

#### Scenario: Boundary respected
- GIVEN the completed change
- WHEN `git diff --stat` is inspected against the base branch
- THEN every changed path is under `design/home-1/`…`design/home-6/` or `openspec/changes/landing-design-directions/`

### Requirement: Product-Fact Grounding
All copy MUST be traceable to a real feature: the tracked 302 redirect (`click_count`, `last_clicked_at`), authenticated CRUD with optional alias (`code`, 3–32 chars, soft-delete via `?archived=1`), the five short-link MCP tools, or API-key ownership (`x-api-key`/`Bearer`). Copy MUST NOT invent capabilities (public create endpoint, rate limiting, the unrelated "MCP servers directory" feature).

#### Scenario: Traceable claim
- GIVEN any headline or body copy in a variant
- WHEN checked against the shared product-facts briefing
- THEN it maps to one of the four grounded feature areas above

### Requirement: Simulated Interaction
Any "try it" or "shorten a link" widget MUST fake its result entirely client-side (a plausible-looking generated code) and MUST NOT issue `fetch`, `XMLHttpRequest`, or any network request other than an optional Google Fonts `<link>`.

#### Scenario: No live network call
- GIVEN a variant's inline `<script>`
- WHEN grepped for `fetch(` or `XMLHttpRequest`
- THEN no match exists

### Requirement: Copy Language
All headline, body, button, and error/empty-state copy MUST be Spanish, Rioplatense, informal "vos" — direct, plain verbs, no filler, no apologies — matching `app/pages/index.vue`'s voice.

#### Scenario: Register check
- GIVEN any user-facing string in a variant
- WHEN read
- THEN it is Spanish, uses "vos" conjugation where applicable, and contains no apology language in error/empty states

### Requirement: Anti-Convergence
No variant MUST share another variant's or the "slug." direction's specific hex palette, display typeface, or signature-device implementation.

#### Scenario: Palette/face/device uniqueness
- GIVEN the CSS custom properties, `font-family` declarations, and signature-element markup of all seven directions (six variants + "slug.")
- WHEN compared pairwise
- THEN no two share the same hex palette, the same display face, or the same signature device

### Requirement: Accessibility Baseline
Each variant MUST show visible keyboard focus, MUST respect `prefers-reduced-motion`, MUST be readable at 360px, and MUST maintain WCAG AA contrast (4.5:1 body, 3:1 large text).

#### Scenario: Reduced motion and focus
- GIVEN `prefers-reduced-motion: reduce` is set and a user tabs through the page
- WHEN the variant is loaded and focus moves between interactive elements
- THEN decorative animation is suppressed and every focused element shows a visible indicator

## Non-Goals

- No backend wiring: no `fetch`/XHR (the demo-create endpoint does not exist on this branch).
- No Nuxt/Vue integration: no routing, no Nuxt UI/Tailwind, no `main.css`.
- No modification of any existing app file (`app/`, `server/`, `nuxt.config.ts`, `package.json`).
- No test-runner requirement — none is configured; verification is manual/file inspection.
- No winner-picking, hybrid-harvesting, or Nuxt-UI portability — future scope.
