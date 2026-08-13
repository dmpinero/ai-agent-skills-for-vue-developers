# Design: landing-design-directions

## Technical Approach

Six mockups are six independent single-file artifacts: no shared runtime, no build step, no imports. The architecture here is therefore not code architecture — it is the shape of the *instructions* and the shape of the *checks*. Exactly three surfaces are shared: the assembled per-agent briefing, the simulated-shorten behavioral contract, and the static verification checklist. Everything else stays unshared so four parallel agents cannot collide.

## Architecture Decisions

### Decision: Briefing assembled by pointer, not by copy

**Choice**: the build prompt is an 8-slot assembly; normative slots quote `proposal.md` verbatim *by reference at assembly time*.
**Alternatives considered**: restating the full briefing text inside `design.md`.
**Rationale**: duplicated normative text drifts. `proposal.md` stays single source; this design owns only assembly order plus the new slots (C, E, H).

| Slot | Content | Source |
|---|---|---|
| A | Product-facts paragraph | `proposal.md` § Shared briefing ¶1, verbatim |
| B | Brainstorm-before-visuals instruction | § Shared briefing ¶2, verbatim |
| C | Process: brainstorm token system → self-critique against the 3 AI-default clusters **and** the other 5 territories **and** "slug." → build → critique again | `frontend-design` SKILL.md + this design |
| D | Assigned territory, full spec | § The six territories (that block) + § Cross-variant guard rails, verbatim |
| E | Copy language: Spanish, Rioplatense, informal *vos* — headlines, body, buttons, empty and error states | this design |
| F | Hard write boundary, naming only that agent's folders | § File contract "Hard boundary", verbatim |
| G | File contract + quality floor | § File contract, verbatim |
| H | Simulated-shorten contract | this design |

In slot C the other five territories appear as **anti-targets only**: name plus a one-line summary. Never their full specs — enough to avoid collision, not enough to copy.

### Decision: Copy is Spanish (Rioplatense, voseo)

**Choice**: per orchestrator directive.
**Alternatives considered**: English (the proposal's assumption); neutral Latin-American Spanish.
**Rationale**: directive. **Verified caveat**: existing app copy is Spanish but uses *tuteo* with peninsular vocabulary (`Añade destino`, `Déjalo en blanco`, `Mantén el actual o cámbialo` — `app/components/short-links/ShortLinkForm.vue`, `ShortLinkEditModal.vue`). Voseo is a deliberate new register, not a match to existing copy. Recorded so a later port does not assume consistency.

### Decision: The simulated shorten is a behavioral contract, not a visual one

**Choice**: fix observable behavior (code shape, timing, failure, clipboard); leave every visual expression of it free.
**Alternatives considered**: a shared JS snippet all six paste (kills divergence, creates a shared surface); leaving it fully free (variants become incomparable).
**Rationale**: comparability of the *moment* without constraining the art direction.

### Decision: The gallery is a separate work unit, outside every territory agent's boundary

**Choice**: build `design/index.html` as a 7th work unit authored by the orchestrator/apply step, not by agents A–D.
**Alternatives considered**: no gallery (rejected: six manual `file://` tabs is exactly the friction the spike must avoid); assign it to agent A (rejected: `design/` root is shared surface and would break the one-folder-per-agent invariant).
**Contract**: plain links to the six variants with territory name and one-line copy angle, deliberately **unstyled** (system font, no palette, no layout opinion) so the index does not prime the comparison.

### Decision: Verification is a static checklist, not tests

**Choice**: mechanical grep/file checks plus explicitly-labeled inspection items.
**Alternatives considered**: introducing a test runner first (out of scope; nothing here is executable code).
**Rationale**: `openspec/config.yaml` sets `test_runner: none`; Strict TDD is not enforceable for static mockups.

## Simulated shorten contract (all six variants)

1. **No network**: no `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, no `<form action>` submit, no `import`.
2. **Fake code mirrors the real generator** (`generateShortCode`, `server/utils/short-links.ts`): 7 chars from `abcdefghijkmnpqrstuvwxyz23456789` — no `l`, `o`, `0`, `1`.
3. **Result string** is `<host>/r/<code>` where host is a static display string, never `location.host` (which is empty under `file://`).
4. **Custom alias** (where the territory has one — `home-6` especially): accept 3–32 chars of `[a-z0-9-]`, otherwise an in-place Spanish error. Never `alert()`.
5. **Latency**: 400–900 ms via `setTimeout`. Under `prefers-reduced-motion: reduce`, resolve in ≤100 ms with no animated transition.
6. **Copy affordance**: `navigator.clipboard.writeText` with a hidden-textarea `execCommand('copy')` fallback (the async clipboard API is origin-restricted under `file://`). Must never throw uncaught; success *and* failure both render visible Spanish feedback.
7. **Re-runnable**: submitting again yields a new code and never double-binds listeners.
8. **Sample metrics** (`click_count`, `last_clicked_at`) are visibly static example data, never implied live.

## Data Flow

    proposal.md ────┐
    frontend-design ┤
    design (C,E,H) ─┴─→ assembled briefing ─→ agents A B C D
                                                   │ write only design/home-N/
                                                   ↓
                        design/index.html ←── 7th unit (orchestrator)
                                                   ↓
                                        sdd-verify static checklist

## File Changes

| File | Action | Description |
|---|---|---|
| `design/home-1..6/index.html` | Create | Self-contained mockup, inline CSS + classic script |
| `design/home-1..6/README.md` | Create | ≤40 lines: token system + self-critique |
| `design/home-N/assets/` | Create (optional) | Locally generated SVG only |
| `design/index.html` | Create | Unstyled gallery; 7th work unit, not an agent's |
| `openspec/changes/landing-design-directions/design.md` | Create | This document |

## Testing Strategy

| Check | How |
|---|---|
| File contract | 6 folders × `index.html` + `README.md`; README ≤40 lines |
| No network | grep each `index.html` for `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `<form action` |
| No ES module | no `type="module"`, no top-level `import`/`export` |
| Fonts | ≤1 Google Fonts `<link>`; every `font-family` carries a local fallback |
| Territory adherence | assigned hex values present; assigned display/body/utility families present |
| Cross-variant uniqueness | no display face reused across variants; no Space Grotesk / IBM Plex Sans / JetBrains Mono; no `#0B0F14`, `#00E5FF`, `#FF7A1A` anywhere |
| Spanish copy | visible-text sampling; no English UI strings in buttons, labels, errors |
| A11y floor | `prefers-reduced-motion` query, `:focus-visible`, a 360px-safe rule |
| Shorten contract | 7-char alphabet generator, simulated delay, clipboard fallback |
| Boundary | `git status` clean outside `design/` and `openspec/changes/landing-design-directions/` |
| Build safety | `pnpm typecheck` + `pnpm build` unaffected (`design/` is outside the Nuxt srcDir) |

Grep rows are mechanical. Territory adherence and Spanish register require reading — `sdd-verify` MUST report those as reviewed-by-inspection, never as passing tests.

## Threat Matrix

N/A — no routing, shell, subprocess, VCS/PR automation, executable-file classification, or process-integration boundary. Static HTML under `design/`, never executed by CI.

## Migration / Rollout

No migration. Rollback: delete `design/`.

## Task-slicing shape (input to sdd-tasks)

One task group per variant (6), each self-contained: brainstorm → token system → `index.html` → README self-critique → per-variant checklist. A 7th group builds `design/index.html`. No group reads or writes another group's files; the only ordering constraint is that group 7 runs last. This maps 1:1 onto per-variant chained-PR slices with no resplitting. 400-line budget risk is High — `sdd-tasks` owns that forecast, not this design.

## Open Questions

- [ ] None blocking.
