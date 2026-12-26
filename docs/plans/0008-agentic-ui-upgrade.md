# Agentic-security portal UI upgrade

This ExecPlan follows `PLANS.md`.

## Purpose and user-visible outcome

Give Avocado.ai's public portal a clearer AI-security product narrative: a strong branded first screen on every detail page, and an Agent Assurance page that shows how a scoped agent action becomes reviewable evidence and a controlled decision. Visitors should find the next action without mistaking a conceptual diagram for a live product screenshot.

## Context and boundaries

The current bilingual Next.js portal already has a commercial dark homepage, SenseL/Guardian identity, Agent Assurance content, NDR E200 downloads, three market entries, and maturity-labelled cases. The user pointed to SPLX's Agentic Radar page as a UI/UX reference. Borrow its information hierarchy (clear claim, tangible workflow visual, staged benefits, CTA rhythm), not its logo, screenshots, color palette, copy, metrics, badges, or layout. No customer telemetry, login, new product claims, backend, analytics, or production dependency is in scope.

The source checkout is outside this session's writable roots. Work in a local clone under the writable workspace; compare the GitHub `main` SHA before publication. Publishing must not overwrite newer remote work.

## Progress

- [x] 2026-12-25: Read repository instructions, current page components, and the SPLX reference page.
- [x] 2026-12-25: Implemented a branded shared detail-page hero and adjusted the E200 secondary CTA for the dark surface.
- [x] 2026-12-25: Implemented a bilingual Agent Assurance workflow illustration and anchor navigation.
- [x] 2026-12-25: Validated content/routes/types/lint, claims, desktop and 320/375px layouts, and static export with the webpack build option.
- [x] 2026-12-25: Published `codex/agentic-ui-upgrade` and opened draft PR #1 for review; production `main` remains unchanged.

## Surprises & Discoveries

- The homepage already has a dark commercial treatment, so the largest inconsistency is the pale shared detail-page hero.
- The Agent Assurance page has detailed, maturity-qualified content but no opening workflow visual or immediate page-specific CTA.
- Existing NDR E200 hero has a secondary CTA styled for a light background; it must change if the shared hero becomes dark.
- This workspace is network-restricted: offline `npm ci` lacked one cached package. A local copy of the source checkout's matching `node_modules` enabled checks. The sandbox blocked Turbopack's CSS worker from opening a local port even with elevated execution; `next build --webpack` and the Pages export succeeded without changing project scripts or deployment configuration.

## Decision Log

- Keep Avocado green, graphite, the existing Guardian asset, and alternating dark/light section rhythm instead of imitating SPLX's cyan/purple glow.
- Use native HTML/CSS for an illustrative agent-action path; use approved page copy and an explicit bilingual illustration caption. Do not suggest it is a product UI or real telemetry.
- Keep all existing public content and routes. The first implementation slice is shared page chrome plus the most directly relevant Agent Assurance landing page.

## Implementation plan

Update `src/components/ui.tsx` and `src/app/globals.css` for shared detail-page presentation, and adjust the E200 inverse CTA. Build a server-rendered Agent Assurance visual component and use it at the top of `AgentAssuranceDetail` in `src/components/detail-pages.tsx`. Add minimal bilingual visual/anchor labels to `src/content/site-content.json`, corresponding types in `src/types/content.ts`, and parity checks in `scripts/verify-content.mjs`. Document the visual rule in `docs/design/DESIGN_SYSTEM.md`.

## Validation and acceptance

Run `npm run check`, `npm run build`, `npm run build:pages`, and `git diff --check`. Review `/zh-Hant/agent-assurance/` and `/en/agent-assurance/` at desktop and 320/375px. Confirm one H1, no horizontal overflow, visible CTA, diagram caption, maturity labels, no broken links, keyboard focus, and reduced-motion fallback. Spot-check E200 and other shared detail pages after the hero change.

## Rollback and recovery

Revert the focused implementation commit. No content is migrated or backend changed; all existing routes and assets remain.

## Outcomes & Retrospective

The first slice is implemented and published on the review branch in draft PR #1. Shared detail pages now open on a dark Avocado-branded stage, and E200's secondary action remains legible. Agent Assurance has a visible scope CTA, a labelled conceptual six-step action map, and bilingual section anchors while retaining all module maturity labels. `npm run check`, `npm run build -- --webpack`, `npm run build:pages -- --webpack`, and `git diff --check` pass. Local browser review of Chinese/English Agent Assurance and the E200 detail page confirmed one H1, readable controls, no horizontal overflow at 320/375px, and a visible illustration disclosure. Production `main` remains unchanged pending review and merge.
