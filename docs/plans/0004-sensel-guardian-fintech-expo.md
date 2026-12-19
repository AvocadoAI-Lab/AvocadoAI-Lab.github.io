# Align the public portal with SenseL Guardian and add FinTech Taipei 2026 records

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

The bilingual public portal keeps its existing product, case, resource, and company content while adopting the lighter SenseL console visual language. Visitors see a static SenseL Guardian brand illustration, a clearer financial-security story, and a four-photo FinTech Taipei 2026 event gallery. The public customer-login entry disappears. Eric Mao's founder card links to his supplied LinkedIn profile.

## Context and boundaries

This is the GitHub Pages-exported Next.js public site, not the authenticated SenseL application. The owner supplied a logged-in SenseL overview as a style reference, a 13-page booth PDF as service context, four exhibition photos, and an Eric Mao LinkedIn URL. The dashboard's tenant data, exact screens, account controls, and operational numbers must not be copied to the public site. The booth PDF has illustrative screens and proposal-like content; only qualitative, public-safe messaging belongs here. The PDF itself is not a public download. User-supplied photos are for the Resources event record; other organizations and faces in the group photo do not imply endorsement or partnership.

## Progress

- [x] 2026-12-20: Audited the current repo, the logged-in SenseL visual reference, the PDF, and supplied photo assets.
- [x] 2026-12-20: Remove the public customer-login link and add Eric Mao's LinkedIn link.
- [x] 2026-12-20: Add a static Guardian vector and align shared visual primitives/homepage with SenseL's light grid, restrained cards, and green accents.
- [x] 2026-12-20: Expand the bilingual FinTech service page with scoped financial-security operations and AI validation messaging.
- [x] 2026-12-20: Add a bilingual FinTech Taipei 2026 event record using all four supplied photos.
- [x] 2026-12-20: Pass content, routes, type, lint, builds, representative visual/mobile, asset, and claims checks.
- [x] 2026-12-20: Publish and verify both locales on the live portal.

## Surprises & Discoveries

- The SenseL overview already contains a waving Guardian SVG in a small white card. Its light mist/grid background, thin borders, lime CTA, and ink-green text are suitable as visual cues; the dense authenticated sidebar and tenant telemetry are not.
- The existing public FinTech assurance page already presents the booth PDF's four services. The missing story is financial security operations: existing tools, evidence-led cases, and human-led decisions.
- The Resources page already has keyboard-accessible event tabs, previous/next controls, and thumbnails. A third event record needs content and photos, not a second carousel.
- Local review at desktop and 320px/375px mobile widths showed no horizontal overflow on the inspected homepage, FinTech, Resources, or Founders routes. The four-photo gallery changed from image 01 to 02 through its next control. The private SenseL data remained outside the public build.

## Decision Log

- Decision: keep one SenseL platform and the existing three primary market-solution cards. Add financial operations within the separate FinTech assurance service page. Rationale: preserves repository product architecture and current content.
- Decision: use a static Guardian vector based on the user-owned SenseL mascot, without a fake chat input or backend capability claim. Rationale: visually aligns the portal while keeping the public/authenticated boundary clear.
- Decision: use the four supplied photos in the existing event gallery with neutral captions. Rationale: documents the exhibition without inferring that people or logos in the photos endorse Avocado.ai.

## Implementation plan

Remove the login content field, header links, unused helper, and related type. Add Eric's LinkedIn URL to both locale records and render it conditionally on his founder card. Update common design tokens and shared UI/header/footer, plus the homepage hero and FinTech service section, to use the Guardian and dashboard-inspired spacing, grid, cards, and color hierarchy while leaving existing content intact. Add a financial-security operations section to the typed bilingual FinTech page and preserve the four current service areas. Add the four photos under `public/events/fintech-taipei-2026/` and a bilingual event record to the existing gallery. Extend content and route checks and record publication permission in the claims ledger.

## Validation and acceptance

Run `npm run check`, `npm run build`, and `npm run build:pages`. Inspect representative desktop and 320px/375px mobile renders in both locales, with no horizontal overflow and one H1 on inspected routes. Verify the customer-login entry is absent on desktop/mobile, Eric's LinkedIn link is correct, both FinTech pages contain the new operations story without unapproved PDF numbers, all four photos are referenced and switch through gallery controls, and no private SenseL dashboard data or PDF is in `public/`. Verify live routes and successful CI/Pages deployment.

## Rollback and recovery

Revert the focused implementation commit to restore the prior public presentation. No authenticated portal, customer data, or backend migration is changed. The supplied photos remain in Downloads; copies can be removed by reverting the commit.

## Outcomes & Retrospective

Implementation and local verification complete. The four source photographs were copied byte-for-byte; the Guardian is a static public illustration. Both builds and `npm run check` pass. Commit `310e37b` was pushed to `main`; CI and GitHub Pages deployment succeeded. Live checks returned HTTP 200 with the new content on the Traditional Chinese homepage and FinTech page, the English founder and Resources pages, the Guardian SVG, and all four JPEGs. The public homepage no longer contains a customer-login label.
