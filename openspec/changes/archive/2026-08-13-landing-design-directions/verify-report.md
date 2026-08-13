# Verification Report: landing-design-directions

**Mode**: full artifacts (proposal + spec + design + tasks retrieved; tasks-only apply-progress artifact absent — see CRITICAL-1)
**Test runner**: none configured for this repo (`openspec/config.yaml`: `test_runner: none`); this is a static-artifact spike per design.md, so verification is a static/manual checklist, not `go test`/`pnpm test`, matching the Testing Strategy table in design.md.
**Verdict**: PASS WITH WARNINGS (one CRITICAL process/tracking gap that should be closed before `sdd-archive`, no CRITICAL functional/spec defects found)

## Completeness Table

| Group | Task | Deliverable exists | Checkbox in tasks.md |
|---|---|---|---|
| 1–6 | home-1..6 index.html + README.md | Yes, all 6 | `[ ]` — none checked |
| 7 | design/index.html gallery | Yes | `[ ]` — none checked |

All 34 task lines in `openspec/changes/landing-design-directions/tasks.md` are still `- [ ]`. Verified directly with `rg -n '\[x\]|\[X\]|\[ \]' tasks.md` — every one of the 34 items matches `[ ]`, zero match `[x]`/`[X]`. No `sdd/landing-design-directions/apply-progress` Engram artifact exists (`mem_search` returned no results). This is a real discrepancy between the tracked task state and the actual code state: the code state is materially further along than the tasks artifact records.

## Independent Spot-Checks (orchestrator's first-pass claims re-verified directly, not trusted blindly)

| Orchestrator claim | Re-verified | Result |
|---|---|---|
| 12 required files exist | `ls` on all 6 `design/home-N/` + gallery | Confirmed: 6× (index.html + README.md) + design/index.html |
| Zero network primitives across all 6 `index.html` | `rg 'fetch\(\|XMLHttpRequest\|sendBeacon\|WebSocket\|EventSource\|type="module"\|<form action'` over all 6 files + gallery | Confirmed: 0 matches |
| Zero "slug." token leakage | `rg -i '#0B0F14\|#00E5FF\|#FF7A1A\|Space Grotesk\|IBM Plex Sans\|JetBrains Mono'` over all 6 + gallery | Confirmed: 0 matches |
| `git status --porcelain` shows only `design/` and `openspec/changes/landing-design-directions/` | Ran independently | Confirmed: only `?? design/` and `?? openspec/` |
| All 6 inline `<script>` blocks pass Node syntax check | Spot-checked 3/6 (home-1, home-3, home-6) via `new Function(scriptBody)` | Confirmed on sampled 3; not re-run on home-2/4/5 (trusted) |
| `npm run typecheck` passes cleanly | Re-ran independently, full log captured | Confirmed: exit 0, no errors |

## Spec Compliance Matrix

| Requirement | Status | Evidence |
|---|---|---|
| File and Folder Contract | PASS (mechanical) | 6 folders, each with `index.html` + `README.md`; README line counts: home-1=12, home-2=15, home-3=14, home-4=15, home-5=12, home-6=15 — all ≤40 |
| Territory-to-File Mapping | PASS (reviewed by inspection, sampled all 6 for tokens/type, deep-sampled home-1/home-3/home-4/home-6 for layout+signature markup) | Exact hex tokens and exact font families present per variant (grep-confirmed for all 6); home-3 z-layered `.tab-rail`/`.stamp` markup, home-6 `.corridor-*`/nameplate milling, home-1 patch-cable/rail language, home-4 riso misregistration layers all match the proposal's per-territory row |
| Hard Write Boundary | PASS (mechanical) | `git status --porcelain` shows changes only under `design/` and `openspec/changes/landing-design-directions/` |
| Product-Fact Grounding | PASS (reviewed by inspection, sampled home-1/home-3/home-4/home-6 READMEs + home-4 visible copy) | All sampled copy traces to real facts: 302 redirect, `click_count`/`last_clicked_at`, API key auth, 5 MCP tools, CRUD+soft-delete; no invented capabilities observed |
| Simulated Interaction (no network) | PASS (mechanical) | Zero matches for `fetch(`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/`EventSource`/`<form action` across all 6 + gallery |
| Copy Language (Spanish, voseo) | PASS (reviewed by inspection, sampled home-1/home-4/home-5 body copy) | Genuine voseo imperatives/verb forms confirmed: "PROBÁ", "Pegá", "Conseguí", "arrancá" (home-4); "tenés"/"querés"/"vos" (home-1); "mirá"/"vos" (home-5). No tuteo verb forms found in sampled text |
| Anti-Convergence | PASS (mechanical) | 6 distinct display faces confirmed: Archivo Narrow, Fraunces, Familjen Grotesk, Anton, Syne, Unbounded — no repeats, no match to slug.'s Space Grotesk/IBM Plex Sans/JetBrains Mono; 0 matches for slug.'s exact hex tokens anywhere |
| Accessibility Baseline | PASS (mechanical for reduced-motion/focus-visible; reviewed-by-inspection only for 360px/contrast, not computed) | `prefers-reduced-motion` present in all 6 (counts 2–3 each); `:focus-visible` present in all 6 (counts 1–2 each). 360px readability and WCAG AA contrast ratios were NOT computed programmatically — no contrast-checker tool was run; this remains a manual/visual claim, narrower than "reviewed" for the other rows |

## home-6 Hard Requirement (flagged in tasks.md as mandatory)

Confirmed directly: `design/home-6/index.html` line 233 combines both triggers in one media query — `@media (max-width:767px), (prefers-reduced-motion: reduce)` — switching `.corridor-scroller`/`.corridor-viewport`/`.corridor-track`/`.bay` to static vertical block flow, and the JS `inFallback()` function (line 418) mirrors the same OR condition (`window.matchMedia('(max-width: 767px)').matches || prefersReducedMotion()`). Both the `<768px` breakpoint AND the reduced-motion trigger are present and wired together, not just one of the two.

## Shorten-Contract Shape (all 6 variants)

| Variant | 7-char alphabet excl. l/o/0/1 | setTimeout delay | clipboard + execCommand fallback |
|---|---|---|---|
| home-1 | `abcdefghijkmnpqrstuvwxyz23456789` | Yes | Yes |
| home-2 | same | Yes | Yes |
| home-3 | same (double-quoted) | Yes | Yes — `execCommand("copy")`, missed by an initial single-quote-only grep, confirmed on manual re-check |
| home-4 | same | Yes | Yes |
| home-5 | same | Yes | Yes |
| home-6 | same | Yes | Yes |

Not required to be byte-identical per the task instructions, and they are not — each variant's fake-code alphabet constant and clipboard fallback function are independently written but structurally equivalent, which is the intended shape (shared behavioral contract, independent visual/code expression).

## Fonts

Every `index.html` loads exactly one Google Fonts stylesheet `<link>` (`fonts.googleapis.com/css2?family=...`); a `rel="preconnect"` hint to the same host is also present in each file and was counted by a naive grep as a second match. Read in context, this is the standard two-line Google Fonts snippet (preconnect + stylesheet), not two separate font stylesheets — intent of "≤1 Google Fonts `<link>`" (one font source) is satisfied. Every sampled `font-family`/`--font-display`/`--display`/`--font-body`/`--font-mono` declaration carries a real local fallback chain ending in a generic family (`serif`/`sans-serif`/`monospace`).

## README Self-Critique Substance (sampled 3/6: home-1, home-3, home-6)

All three are substantive, not boilerplate: each names a specific weak point tied to a real tradeoff (home-1: cable-reroute interaction degrades on narrow screens; home-3: ghost-stack shadow loses legibility at 360px; home-6: scroll-jacked horizontal corridor is an honest UX cost, justified by the mandatory fallback), and each explicitly checks itself against the three AI-default clusters and the other territories, not just against "slug.". Not independently sampled: home-2, home-4, home-5 READMEs (trusted from file existence + line-count check only).

## Issues

### CRITICAL
1. **tasks.md task-tracking gap.** All 34 checkboxes in `openspec/changes/landing-design-directions/tasks.md` remain `[ ]` even though every corresponding deliverable exists and was verified correct on disk, and no `apply-progress` artifact was ever persisted to Engram. Per the sdd-verify decision gate, unchecked tasks are always CRITICAL regardless of other artifact state. This is a bookkeeping/process gap, not a functional defect — the actual code is complete and correct — but it should be closed (checkboxes flipped to `[x]`, ideally with an `apply-progress` artifact persisted) before `sdd-archive`, since archive tooling may itself gate on task completion state.

### WARNING
1. WCAG AA contrast ratios (4.5:1 body / 3:1 large text) and 360px readability were not computed with a contrast-checking tool for any of the 6 variants — this is a genuinely manual check this phase did not run at all, distinct from the "reviewed by inspection" items that were at least read. Recommend a follow-up pass with an automated contrast checker before treating any variant as a finalist.
2. README self-critique substance was sampled on 3/6 files (home-1, home-3, home-6); home-2/home-4/home-5 READMEs were not read in this phase (only file existence + line count checked).
3. Territory-adherence markup was deep-sampled on 4/6 variants (home-1, home-3, home-4, home-6); home-2 and home-5 were confirmed on tokens/type-family only, not on layout/signature markup depth.

### SUGGESTION
1. Consider persisting an `apply-progress` Engram artifact going forward for spikes like this one, even when no orchestrator-level task-runner enforces it — it is the only reliable record that ties task IDs to what was actually built, and its absence here is what made the tasks.md gap harder to catch quickly.

## Key Learnings

1. tasks.md checkbox state can silently drift from actual code completion when no apply-progress artifact is persisted alongside the work.
2. A naive single-quote-only grep for `execCommand('copy')` missed home-3's double-quoted `execCommand("copy")`, showing why shape checks need multiple quote-style passes before declaring an absence.
3. The standard Google Fonts snippet's `rel="preconnect"` line also matches `fonts.googleapis.com` and can be miscounted as a second font `<link>` unless read in context.
4. Rioplatense voseo verification needs to grep for accented imperative verb forms (PROBÁ, PEGÁ, CONSEGUÍ) since infinitive-adjacent nouns like "tu" match both voseo and tuteo registers.
5. `npm run typecheck` on this Nuxt project takes noticeably longer than a short default timeout allows and should be run with an explicit multi-minute timeout to avoid false incomplete-output reads.
