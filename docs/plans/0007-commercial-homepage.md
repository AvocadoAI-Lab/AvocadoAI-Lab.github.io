# Sharpen the public portal's commercial homepage

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

An enterprise buyer can immediately understand SenseL's AI/IT/OT security positioning, see a credible conceptual product workflow, choose a first engagement path, and contact Avocado.ai without searching through the site. The homepage should feel like a polished AI-security product company rather than a plain brochure, while retaining the existing product family and three market entries.

## Context and boundaries

The public portal is a bilingual static Next.js site. Its current white-on-mist homepage hero and capability-chip strip are visually calm but weak as a commercial entry. The site already has a header contact CTA, a SenseL product family, anonymous cases with explicit maturity labels, and a final CTA. Keep existing approved content and links. Do not add customer logos, claims of deployment or performance, testimonials, fictional dashboard screenshots, unapproved numbers, autoplay, a form backend, authenticated data, or new production dependencies. Existing FinTech photographs are approved for the Resources event record and must not be reused as homepage endorsements.

## Progress

- [x] 2026-12-20: Reviewed the current homepage, content model, claims boundaries, and current AI-security marketing patterns.
- [x] 2026-12-20: Built a premium, clearly conceptual SenseL hero visual and dark commercial first screen.
- [x] 2026-12-20: Added bilingual buyer value and a scoped-engagement path; the primary homepage CTA leads to contact.
- [x] 2026-12-20: Refined product/solution visual hierarchy without removing any current product or market entry.
- [x] 2026-12-20: Passed content/routes/type/lint/build/Pages-export and diff checks; reviewed claims, desktop and 375/320px mobile layouts, and the reduced-motion CSS guard.
- [x] 2026-12-20: Published to the existing repo and confirmed live Chinese and English homepages.

## Surprises & Discoveries

- The current first-screen primary action leads to an informational platform page; a visitor ready to discuss a project must use the small header CTA or reach the end of the homepage.
- The current `proof` strip lists five capabilities but does not prove a customer outcome. It should be presented as value/approach, never as a trust-logo or results bar.
- Existing field-case and engineering statuses already distinguish methods, PoC patterns, blueprints, previews, and research. They are useful credibility signals only with their stage labels intact.
- A market scan of current enterprise AI-security pages (for example Wiz and Lakera) reinforced the pattern of outcome-led first screens, visible product story, and a clear sales path; no competitor claims, imagery, or layout will be copied.
- The pre-existing root layout fixes the HTML language to `zh-Hant`, including English routes. It does not block this visual release, but should be addressed in a separate SEO/accessibility change.

## Decision Log

- Keep the existing outcome-led hero headline and SenseL/Guardian brand assets, but elevate them in a deep graphite/forest stage with one dominant contact CTA and a secondary product CTA.
- Use an original HTML/CSS/SVG-style conceptual workflow instead of a simulated product screenshot. Label it as an illustration; do not invent case IDs, metrics, or real-time system state.
- Add one compact, scope-qualified engagement pathway rather than pricing, packages, guarantees, or a long new page. The service selection and delivery details remain project-specific.
- Keep the three market solutions and AvocadoNDR E200 as separate, visible entries.

## Implementation plan

Extend bilingual `src/content/site-content.json` and `src/types/content.ts` with buyer-value and engagement copy; update `scripts/verify-content.mjs` for locale parity and CTA targets. Build a presentational hero-visual component using existing approved brand assets and semantic labels. Update `src/components/home-page.tsx` to compose the dark first screen, value rail, commercial engagement section, and stronger product/solution card hierarchy. Add scoped styles in `src/app/globals.css` and document the visual pattern in `docs/design/DESIGN_SYSTEM.md`. Keep server rendering and existing paths.

## Validation and acceptance

Run `npm run check`, `npm run build`, `npm run build:pages`, and `git diff --check`. Inspect both locale homepages at desktop and 375/320px; confirm one H1, readable first-screen CTA, no horizontal overflow, working contact/platform/solution links, and a visible illustration disclosure. Verify the page remains understandable with reduced motion and that the new copy contains no unsupported customer, deployment, pricing, SLA, or performance claim. Confirm CI, Pages, and live routes after push.

## Rollback and recovery

Revert the focused homepage implementation commit. Existing routes, assets, and detail pages remain intact; no authenticated application or customer record is changed.

## Outcomes & Retrospective

The new first screen presents SenseL on a dark, high-contrast stage with a visible contact path, a labelled illustrative workflow, and three scoped buyer-value pillars. The SenseL product family, E200, three market solutions, FinTech service, and case-study maturity labels remain visible. `npm run check`, `npm run build`, `npm run build:pages`, and `git diff --check` pass. Local browser review confirms one H1, no horizontal overflow at 320/375px, readable bilingual CTAs, and visible illustration disclosure. Commit `0c5bf25` passed both CI and Pages deployment. The live Chinese and English homepages show the new CTA, engagement pathway, and illustration disclosure; the Chinese first screen was visually verified on the custom domain.
