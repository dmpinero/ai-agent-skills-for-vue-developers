# home-3 — Records Office

**Palette:** `#DCE3E8` card stock · `#F7F9FA` paper · `#243447` ink navy · `#7A2E39` oxblood stamp · `#3F7D6E` filing green.
**Type:** display Familjen Grotesk, body Karla, utility DM Mono.
**Layout:** a fixed card stack behind a row of protruding tab buttons (ALTA / CICLO / AGENTES / FICHA) — clicking a tab swaps which "record" sits on top; ghost paper edges behind it imply the rest of the file, so depth, not scroll, is the primary axis.
**Signature:** the rubber stamp — CREADO / ENMENDADO / RETIRADO impressions thunk onto a record off-register (oxblood + a pale ghost double-print), fired live when you file a link and replayed on the lifecycle card.

## Brainstorm / self-critique

Who arrives: a dev evaluating whether to wire this into their stack, or an agent-tool tinkerer who heard "MCP" and wants proof it's real. First 10 seconds need: what it does (shorten with an optional alias, tracked redirect), evidence it's real (a working-feeling generate flow, real header/route names), and the one genuinely distinctive fact — five MCP tools an agent can call directly. Noise to cut: marketing stats, fake logos, "trusted by" bars, pricing — none of that exists or matters here.

Records Office gave me the metaphor almost for free: a short link *is* a bureaucratic case file — opened, amended without losing its number, retired but never destroyed (soft delete). I built four cards around that: ALTA (the live create demo, front by default so the hero is the real interaction, not a claim about one), CICLO (explains PATCH/soft-delete through the stamp lifecycle), AGENTES (the five MCP tools, kept strictly separate from the unrelated MCP-directory feature), FICHA (the actual auth header, routes, and a static curl example).

Self-critique: oxblood sits close to terracotta territory, so I kept it small — stamp ink only, never a background or button fill — and let cool paper/navy carry the page instead. Rounded folder-tab corners and layered shadows were a deliberate move away from the newspaper/hairline cluster the card-stack shape could easily have collapsed into. Filing green stayed a minor accent so it wouldn't drift toward home-1's industrial rails. Biggest honest weakness: on very narrow screens the ghost-stack shadow effect reads as a subtle drop shadow rather than a stack of papers — the ambition of the ledger runs slightly ahead of what's legible at 360px.
