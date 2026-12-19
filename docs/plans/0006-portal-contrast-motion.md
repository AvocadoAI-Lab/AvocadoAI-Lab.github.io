# Raise portal contrast and add restrained motion

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

Visitors can distinguish page sections, cards, secondary text, and keyboard focus more easily across the bilingual public portal. A few brief visual cues make the SenseL signal story and interaction states feel alive without obscuring information or requiring motion to understand the site.

## Context and boundaries

The existing Next.js static portal uses shared Tailwind color tokens, reusable UI components, a homepage signal diagram, and a manually controlled Resources event gallery. Keep the current content, routes, photographs, product positioning, bilingual parity, and GitHub Pages deployment. No autoplay carousel, scroll-jacking, continuous particle effects, new client JavaScript, or production dependency. Respect `prefers-reduced-motion` and preserve legible static content before animation begins.

## Progress

- [x] 2026-12-20: Audited the deployed homepage and current design tokens/components for low-contrast surfaces and motion opportunities.
- [x] 2026-12-20: Increase light/dark text, card, section, and focus contrast without changing brand identity.
- [x] 2026-12-20: Add brief nonessential signal, interactive-card, CTA, and manual-gallery motion with reduced-motion fallback.
- [x] 2026-12-20: Pass local quality gates and inspect desktop/mobile, keyboard focus, and reduced-motion behavior.
- [x] 2026-12-20: Publish to the existing GitHub Pages repository and confirm live pages.

## Surprises & Discoveries

- Most body text passes 4.5:1, but `text-evidence` on mist is close at roughly 4.76:1; pale sections and 8–12% borders visually merge.
- Lime text on current forest is roughly 4.14:1; white at 60% on forest is roughly 4.00:1. The lime focus outline is only about 1.91:1 on white.
- The homepage already has a static input → SenseL/Guardian → output story, and the event gallery changes only when the visitor selects a photo. These are suitable for short, optional visual cues.

## Decision Log

- Darken forest slightly rather than changing the primary avocado CTA color; strengthen the evidence-gray token and card/section separation.
- Use a dark focus ring on light surfaces and a bright ring on dark surfaces. Color alone is not the signal: retain visible borders, labels, and semantic states.
- Use one-time CSS motion and hover/focus feedback. No information is introduced only by animation; reduced-motion disables the effects.

## Implementation plan

Update `src/app/globals.css` design tokens, surface backgrounds, focus styles, and keyframes. Adjust shared controls and key home/detail surfaces in `src/components/ui.tsx`, `site-header.tsx`, `site-footer.tsx`, and other affected components. Add a static connector with a one-time sweep to the homepage visual; improve card focus and CTA feedback. Give manually selected event images a short fade. Update `docs/design/DESIGN_SYSTEM.md` with contrast/motion guidance. No content schema or route change is expected.

## Validation and acceptance

Run `npm run check`, `npm run build`, `npm run build:pages`, and `git diff --check`. Confirm relevant small text meets at least 4.5:1, visible focus indication is distinguishable on both light and dark surfaces, page content is fully present with animations disabled, and narrow mobile layouts have no horizontal overflow. Check the live Chinese and English homepages and a key service page after deployment.

## Rollback and recovery

Revert the focused visual implementation commit; the content and static routes remain unchanged. No authenticated portal or customer data is affected.

## Outcomes & Retrospective

The color token and surface changes make the home, shared inner-page hero, navigation, footer, product cards, and FinTech diagrams more distinct while retaining the avocado CTA color. A one-time signal sweep and decorative Guardian entrance, short card/arrow interaction feedback, and a manual-gallery fade were added without client-side animation dependencies. `npm run check`, `npm run build`, `npm run build:pages`, and `git diff --check` passed. Browser QA confirmed the Chinese desktop homepage, 375/320px layouts without horizontal overflow, one H1 on the FinTech page, a visible dark keyboard outline on light surfaces, and no hero/Guardian animation when `prefers-reduced-motion: reduce` is emulated. The gallery advanced only after clicking Next and applied its short image animation. Independent review found no release blocker. Implementation commit `c9818c8` passed GitHub CI and Pages deployment; the live Chinese and English homepages had the new forest token and hero animation, and the live FinTech service page retained its workflow without overflow.
