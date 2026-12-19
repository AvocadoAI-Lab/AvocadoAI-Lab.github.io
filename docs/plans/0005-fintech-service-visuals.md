# Make the FinTech security service concrete and visual

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

Visitors to the Traditional Chinese and English FinTech AI Security Assurance landing pages can see what each selectable service does, what reviewable records it can produce, how approved security signals become human-reviewed cases and reports, what an AI assistant should be tested against, and how to begin with one scoped system. Three original, semantic service/process illustrations and one approved FinTech Taipei 2026 photograph make the service understandable without exposing fictional product screens or private proposal data.

## Context and boundaries

The source is the owner's 13-page `SenseL_FinTech2026_攤位簡報_v5_無講稿.pdf`, particularly slides 3–5 and 7–13. The PDF itself is not a public download. Slides 7–13 label their UI as mockups with fictional data; do not publish those screenshots, example case identifiers, scores, alert counts, SLA, or unqualified local-model assertions. Do not copy slide 1–2 regulatory dates or self-assessment counts, slide 3 fixed training duration, or slide 5 four-week/quarterly schedule. Keep the existing four-service page, SenseL product positioning, approved exhibition media, static-export architecture, and bilingual parity. Explain that service scope, integrations, model placement, and deliverables depend on project agreement.

## Progress

- [x] 2026-12-20: Reviewed all 13 source pages visually and extracted public-safe service and process concepts.
- [x] 2026-12-20: Expand bilingual service copy and typed content with concrete activities, deliverables, AI tests, inputs, and qualified boundaries.
- [x] 2026-12-20: Build semantic, responsive original illustrations and reuse one approved exhibition photograph.
- [x] 2026-12-20: Extend content checks and record the source-to-public wording decision.
- [x] 2026-12-20: Pass content, routes, type, lint, build, Pages export, responsive, and independent claims review.
- [x] 2026-12-20: Publish to the existing GitHub Pages repo and confirm live pages/assets.

## Surprises & Discoveries

- The current landing page covers the four service names and general workflow, but does not show per-service outputs or a visual explanation of how data becomes a reviewed case.
- The deck provides clear content for deliverables (slide 3), AI assistant checks (slide 4), existing-tool intake and governance (slides 7–8), case/evidence/response/report flow (slides 9–11), and qualified Guardian/investigation assistance (slides 12–13).
- The four approved FinTech Taipei 2026 photographs are already in the public asset directory; a single booth-demonstration photo can add a real event record without new image permissions.

## Decision Log

- Decision: create native HTML/SVG figures rather than publishing PDF screenshots or AI-generated bitmaps. Rationale: diagrams need precise bilingual labels, responsive reading order, and no fictional customer/case details.
- Decision: show four services as separately selectable, with typical deliverables rather than guaranteed bundles. Rationale: matches the deck and avoids implying one fixed engagement.
- Decision: describe Guardian and investigation assistance as project-scoped and human-reviewed, not universally available or autonomous. Rationale: slides 12–13 are explicitly illustrative.

## Implementation plan

Extend `src/types/content.ts` and both locale records in `src/content/site-content.json` with service deliverables, a five-stage operational flow, four AI-assistant validation scenarios, first-engagement inputs, illustration labels, and an approved event-photo reference. Update `src/components/fintech-assurance-detail.tsx` and a small presentational illustration component to render three visually distinct, accessible figures with no additional client JavaScript or production dependencies. Keep all copy in the content layer. Update `scripts/verify-content.mjs`, `docs/content/CLAIMS_LEDGER.md`, and the docs index. Reuse a photo already approved under C-023.

## Validation and acceptance

Run `npm run check`, `npm run build`, and `npm run build:pages`. Inspect both locale landing pages at desktop and narrow mobile widths: one H1, no horizontal overflow, readable diagram text, meaningful alt/captions, clear CTA, correct event link, and no missing image. Confirm all public terms are qualitative, source mockup identifiers and unapproved numbers are absent, and the PDF was not copied under `public/`. Confirm GitHub CI/Pages success and live routes.

## Rollback and recovery

Revert the focused implementation commit. The previous FinTech landing page and shared pages remain available; no authenticated SenseL data, backend, or customer records are changed.

## Outcomes & Retrospective

The bilingual landing pages now contain four selectable services with typical records, a five-stage SenseL evidence flow, four AI-assistant test areas, a three-input first-engagement checklist, and one approved exhibition photo. Original responsive figures replace fictional deck mockups. Local content, route, type, lint, production build, and GitHub Pages export checks passed; desktop and 375/320px previews showed no horizontal overflow. Independent claims review found no release blocker. Commit `e71fdc4` passed GitHub CI and Pages deployment; both locale pages and the approved photo returned HTTP 200 on the custom domain and GitHub Pages origin, with the new copy present.
