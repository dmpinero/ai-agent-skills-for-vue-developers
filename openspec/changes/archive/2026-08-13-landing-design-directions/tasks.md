# Tasks: landing-design-directions

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~2,400–3,200 (≈350–500/variant × 6 + ~80–150 gallery) |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 → PR 6, one per variant; PR 7 gallery, last |
| Delivery strategy | ask-on-risk |
| Chain strategy | pending |

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: pending
400-line budget risk: High

**Note**: each variant is a single self-contained `index.html` (inline CSS + SVG signature element + JS shorten-simulation), independently likely 300–500 lines — close to or over the 400-line budget even per slice. Ask the human: (a) stacked-to-main, (b) feature-branch-chain, or (c) `size:exception` per variant if a single variant's diff still exceeds 400 lines standalone.

### Suggested Work Units

| Unit | Goal | Likely PR | Focused test command | Runtime harness | Rollback boundary |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | `design/home-1/` Switchboard complete | PR 1 | `rg -n "fetch\(|XMLHttpRequest|type=\"module\"" design/home-1/index.html` (no match) | Open `design/home-1/index.html` via `file://`, tab through focus order | `rm -rf design/home-1/` |
| 2 | `design/home-2/` Transcript complete | PR 2 | same grep on `design/home-2/index.html` | Open via `file://`, scroll to trigger tool-call typing | `rm -rf design/home-2/` |
| 3 | `design/home-3/` Records Office complete | PR 3 | same grep on `design/home-3/index.html` | Open via `file://`, cycle z-layered tabs, trigger stamp | `rm -rf design/home-3/` |
| 4 | `design/home-4/` Riso Poster complete | PR 4 | same grep on `design/home-4/index.html` | Open via `file://`, hover overprint re-registration | `rm -rf design/home-4/` |
| 5 | `design/home-5/` Key Card complete | PR 5 | same grep on `design/home-5/index.html` | Open via `file://`, submit shorten form, verify clipboard fallback | `rm -rf design/home-5/` |
| 6 | `design/home-6/` Nameplate complete | PR 6 | same grep on `design/home-6/index.html`; also check horizontal-axis fallback at <768px | Open via `file://` at 375px width and with `prefers-reduced-motion` | `rm -rf design/home-6/` |
| 7 | `design/index.html` gallery (after 1–6) | PR 7 | `rg -n "fetch\(|XMLHttpRequest" design/index.html` (no match) | Open via `file://`, click each of 6 links | `rm design/index.html` |

## Group 1: home-1 — Switchboard

- [x] 1.1 Brainstorm (spec: Product-Fact Grounding) homepage content for redirect-as-routing angle before any visuals.
- [x] 1.2 Define token system: `#2E3A34`/`#4C5D52`/`#C9A227`/`#E8E2D0`/`#D24A2A`; Archivo Narrow / Public Sans / Cutive Mono.
- [x] 1.3 Build `design/home-1/index.html`: horizontal-rails layout, patch-cable SVG signature, simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 1.4 Write `design/home-1/README.md` (≤40 lines): tokens + self-critique vs 3 AI-default clusters, other 5 territories, and "slug.".
- [x] 1.5 Verify home-1 against Testing Strategy checklist (design.md): no-network grep, no ES-module, fonts, territory adherence, contrast, 360px, `prefers-reduced-motion`.

## Group 2: home-2 — Transcript

- [x] 2.1 Brainstorm content for the MCP-agent-voice angle before any visuals.
- [x] 2.2 Define token system: `#2A1B54`/`#1A1033`/`#B49CFF`/`#FF8A7A`/`#F5D547`; Fraunces / Work Sans / Martian Mono.
- [x] 2.3 Build `design/home-2/index.html`: vertical dialogue-turn layout, inline tool-call block (5 tools/turns) typed on scroll, simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 2.4 Write `design/home-2/README.md` (≤40 lines): tokens + self-critique.
- [x] 2.5 Verify home-2 against Testing Strategy checklist.

## Group 3: home-3 — Records Office

- [x] 3.1 Brainstorm content for the CRUD-lifecycle angle before any visuals.
- [x] 3.2 Define token system: `#DCE3E8`/`#F7F9FA`/`#243447`/`#7A2E39`/`#3F7D6E`; Familjen Grotesk / Karla / DM Mono.
- [x] 3.3 Build `design/home-3/index.html`: z-layered tabbed-card layout, off-register rubber-stamp signature, simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 3.4 Write `design/home-3/README.md` (≤40 lines): tokens + self-critique.
- [x] 3.5 Verify home-3 against Testing Strategy checklist.

## Group 4: home-4 — Riso Poster

- [x] 4.1 Brainstorm content for the click-tracking/afterlife angle before any visuals.
- [x] 4.2 Define token system: `#E9EAE4`/`#0078BF`/`#FF48B0`/`#FFE800`/`#4A2B63`; Anton / Epilogue / Azeret Mono.
- [x] 4.3 Build `design/home-4/index.html`: poster off-axis composition, overprint-misregistration signature (hover re-register), simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 4.4 Write `design/home-4/README.md` (≤40 lines): tokens + self-critique.
- [x] 4.5 Verify home-4 against Testing Strategy checklist.

## Group 5: home-5 — Key Card

- [x] 5.1 Brainstorm content for the authenticated-ownership angle before any visuals.
- [x] 5.2 Define token system: `#332B4A`/`#00A8A8`/`#7B4BFF`/`#C6CBD4`/`#FBFAF7`; Syne / Manrope / Kode Mono.
- [x] 5.3 Build `design/home-5/index.html`: fixed split-diptych layout, tilt-reactive embossed key-card signature with foil sweep, simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 5.4 Write `design/home-5/README.md` (≤40 lines): tokens + self-critique.
- [x] 5.5 Verify home-5 against Testing Strategy checklist.

## Group 6: home-6 — Nameplate

- [x] 6.1 Brainstorm content for the custom-alias angle before any visuals.
- [x] 6.2 Define token system: `#B8B5AE`/`#8A877F`/`#1B4FD8`/`#F2C500`/`#3A3128`; Unbounded / Figtree / Spline Sans Mono.
- [x] 6.3 Build `design/home-6/index.html`: horizontal-corridor layout (vertical fallback under `prefers-reduced-motion`/<768px), engraved-nameplate signature, simulated-shorten contract, Spanish voseo copy, a11y floor.
- [x] 6.4 Write `design/home-6/README.md` (≤40 lines): tokens + self-critique.
- [x] 6.5 Verify home-6 against Testing Strategy checklist, including the horizontal→vertical fallback.

## Group 7: Gallery (runs last, after Groups 1–6)

- [x] 7.1 Build `design/index.html`: unstyled (system font, no palette, no layout opinion) plain links to all six variants, each with territory name and one-line copy angle.
- [x] 7.2 Run cross-variant checks (design.md Testing Strategy): no shared display face, no shared hex tokens, no `#0B0F14`/`#00E5FF`/`#FF7A1A`, no Space Grotesk/IBM Plex Sans/JetBrains Mono anywhere.
- [x] 7.3 Confirm boundary: `git diff --stat` shows changes only under `design/` and `openspec/changes/landing-design-directions/`.
- [x] 7.4 Confirm build safety: `pnpm typecheck` and `pnpm build` unaffected.
