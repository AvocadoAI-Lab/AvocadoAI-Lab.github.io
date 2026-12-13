# Publish a de-identified FinTech AI Security Assurance landing page

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

Visitors in Traditional Chinese or English can understand Avocado.ai's FinTech AI Security Assurance service, its four service areas, how an authorized engagement is scoped and verified, and how to contact the team. The page describes an offering, not a completed client engagement or regulatory certification.

## Context and boundaries

An owner-supplied board proposal is a confidential source for the service taxonomy and delivery method. Its client identity, former names, financials, schedules, specific system candidates, operational baselines, proposed third parties, regulatory counts, and acceptance thresholds must not enter the public repository or website. The source deck itself must not be uploaded or copied into `public/`. This public static site is separate from the authenticated customer portal. The existing three primary market solutions remain unchanged.

## Progress

- [x] 2026-12-13: Added a bilingual de-identified service page and a compact homepage/footer entry.
- [x] 2026-12-13: Passed content, route, type, lint, build, static export, privacy scan, and mobile visual checks.
- [x] 2026-12-13: Published and verified both localized routes on the live portal.

## Surprises & Discoveries

- The source is a proposal, so its pilot, budget, timetable, and expected outcomes cannot be used as public proof of delivery.
- The existing portal fixes three primary market entries. A separate service route can present the FinTech offering without implying a fourth established market solution or changing the solution slug model.

## Decision Log

- Decision: publish `/services/fintech-ai-security-assurance` in both locales, with a featured homepage service strip and footer link. Rationale: it is discoverable without crowding the five-item header or changing the three market-solution cards.
- Decision: describe four service areas: AI-assisted source-code review, controlled AI red-team validation, defensive AI-assisted analysis, and team enablement. Rationale: these are the generalizable parts of the supplied proposal.
- Decision: describe scoped delivery through authorization, baseline, controlled testing, remediation, and retest evidence. Rationale: the method is useful to prospective customers while avoiding client-specific commitments, fixed duration, SLA, certification, or outcome claims.

## Implementation plan

Add a typed bilingual content record behind `src/content/content.ts`. Render a Server Component landing page with a concise hero, four service areas, a four-step engagement sequence, representative deliverables, scope guardrails, and one contact action. Add localized route metadata and sitemap entries. Add a homepage feature strip and footer link. Extend content parity and route checks. Use existing design tokens and no new runtime dependency.

## Validation and acceptance

Run `npm run verify:content`, `npm run verify:routes`, `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run build:pages`. Inspect source and generated HTML for client or partner identifiers, numbers, pricing, proposal language, and PDF/PPTX leakage. Confirm both service routes, homepage/footer links, localized metadata, one H1, and no horizontal overflow at 320px and 375px. The founders and culture pages must remain intact.

## Rollback and recovery

Revert the focused service-page commit to remove the service route, content, homepage strip, and footer link. No client data or server-side migration is involved.

## Outcomes & Retrospective

The bilingual landing page now explains four service areas, scoped delivery, representative records, and customer-controlled boundaries. The homepage and footer link to it without changing the three existing market solutions. `npm run check`, `npm run build`, and `npm run build:pages` passed; desktop and true 375px/320px mobile renders were inspected with one H1 and no horizontal overflow. A source/privacy review found no client identity, financial or schedule terms, certification, or proposal file in the public page. GitHub Pages deployment and CI passed; both live service URLs and the homepage entry returned HTTP 200 with the expected localized content.
