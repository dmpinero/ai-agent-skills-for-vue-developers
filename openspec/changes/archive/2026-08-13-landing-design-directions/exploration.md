# Exploration: landing-design-directions

6 alternative homepage design mockups, built by 4 parallel agents, for comparison against the established "slug." direction.

## Current State

**Real product (verified by reading code):**
- SQLite-backed short links: `server/utils/short-links.ts` (better-sqlite3, `data/short-links.db`, WAL mode).
- Authenticated CRUD (header `x-api-key` or `Authorization: Bearer`): `POST /api/short-links`, `GET /api/short-links`, `GET|PATCH|DELETE /api/short-links/[code]`. Custom alias supported via optional `code` (3-32 chars) on this authenticated endpoint only. Two seeded local dev keys: `dmpinero`, `dev-local-shortlinks-key`.
- Real 302 redirect + click tracking: `server/routes/r/[code].get.ts` (`resolveShortLink` → `recordShortLinkHit` → `sendRedirect(..., 302)`).
- Live MCP server (`@nuxtjs/mcp-toolkit`), 5 tools in `server/mcp/tools/short-links/` (create/get/list/update/delete).
- A separate feature exists: "MCP servers management" (`server/api/mcp-servers*`, `McpServerManager.vue`) — registers/exports *other* MCP configs, distinct from the short-link MCP tools; agents should not conflate the two.
- Existing dashboard: `app/pages/index.vue` on this branch is currently branded **"Nuxtly"** (dark blue/emerald palette), NOT "slug." The established "slug." direction (ink/signal/cut, ticket-stub, Space Grotesk/IBM Plex Sans/JetBrains Mono) exists nowhere in this branch's repo files — it's a conversational decision from a prior grill-me design session that build agents must be told directly, since they can't discover it by reading code.
- `app/app.vue` wraps everything in `UApp > NuxtLayout > NuxtPage`; global `app/assets/css/main.css` forces `color-scheme: light` and paints a body gradient from Nuxt-UI CSS vars — a persistent app-wide visual layer any routed page would inherit.
- `openspec/config.yaml`: no test runner/linter/formatter; only `nuxi typecheck` + `pnpm build` enforced by CI.
- `package.json`: `@nuxt/ui ^4.9.0`, `@nuxtjs/mcp-toolkit ^0.17.2`, `better-sqlite3`, `tailwindcss ^4.3.1`, `zod ^4.4.3`, `nuxt ^4.4.8`. No rate-limiting library anywhere in the repo.

**Discrepancy vs. the original task brief:** the brief assumed a public unauthenticated `POST /api/short-links/demo` endpoint already existed. It does not exist on this branch — it was built in an earlier uncommitted session and is currently stashed on `main` (`stash@{0}`, verified via `git stash list`), not present here. Any "shorten it live" hero interaction in the 6 designs must be either purely simulated client-side (recommended, matches the static-mockup approach below) or explicitly labeled as a proposed future capability — not wired to a real backend call.

## Approaches Considered

1. **Self-contained static HTML/CSS/JS per folder** — `design/home-1/` … `design/home-6/`. Matches the literal folder naming from the brief, zero coupling to Nuxt UI/Tailwind global theme, viewable without a dev server, cannot break CI (`nuxi typecheck`/`pnpm build`), structurally guarantees zero write-overlap between parallel agents, zero risk to the stashed dashboard rework. Con: no reuse of real Nuxt UI components (acceptable — isolation is the goal for a comparison spike).
2. **Routed Nuxt/Vue pages** — `app/pages/design/home-1.vue` … `home-6.vue`. Immediately live in the app, reuses real components, but inherits the global light-theme CSS layer (fights divergent art direction) and creates shared-file collision risk (`app/pages/`, `nuxt.config.ts`, project-wide typecheck) across parallel agents even with directory scoping.

## Decision

**Approach 1 — static self-contained folders under `design/home-1/` … `design/home-6/`.** Matches the brief literally, gives each parallel agent a hard structural write boundary, imposes zero risk on the live Nuxt build or the stashed work, avoids global-CSS bleed. Porting a winner into a real Nuxt page is explicit future scope, not part of this change.

## What "review the project" must produce per agent

Each of the 4 build agents must ground its brainstorm in the real feature set: authenticated URL shortening with optional custom alias (no public/anonymous endpoint exists); real tracked 302 redirects at `/r/:code`; full authenticated CRUD lifecycle; a live MCP server exposing 5 short-link tools (the differentiating hook the established "slug." direction already leads with — new variants should ground content in this same real capability through a different creative lens); a distinct "MCP servers management" feature not to be conflated with the above; and that `app/pages/index.vue` ("Nuxtly") is NOT the baseline to diverge from — the real baseline is the ink/signal/cut/ticket-stub "slug." direction, which must be supplied to each agent directly since it isn't discoverable from the repo.

## What "different direction" concretely constrains

The `frontend-design` skill names 3 AI-default clusters: (1) warm cream + serif + terracotta; (2) near-black + single bright accent; (3) broadsheet/hairline/newspaper. The established "slug." direction sits in cluster (2). The 6 new variants must avoid re-landing in cluster (2), and also avoid clusters (1) and (3) as generic fallbacks — each needs its own genuinely distinct token system (palette family, type pairing, layout paradigm, signature element), self-critiqued per the skill's brainstorm→critique process.

Because 4 agents produce 6 variants (at least one agent authors 2, whose outputs must also differ from each other) and parallel agents can't see each other's live output, real diversity across all 7 directions (1 established + 6 new) requires pre-assigning distinct named target territories per agent/variant up front rather than trusting organic divergence.

## Risks

- Demo endpoint/rate limiting assumed in the original brief does not exist on this branch — propose/tasks must not assume it's wireable; design content around a simulated or clearly-labeled-as-future interaction instead.
- Without pre-assigned distinct target directions per agent/variant, parallel agents risk converging on similar choices.
- The routed-Nuxt-pages alternative (if ever revisited) creates indirect collision risk via shared `app/pages/`/typecheck surface even without literal file overlap.

## Ready for Proposal

Yes.
