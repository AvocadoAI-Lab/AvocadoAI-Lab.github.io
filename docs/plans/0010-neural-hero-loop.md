# Neural hero loop

This ExecPlan follows `PLANS.md`.

## Purpose and user-visible outcome

The homepage brain and avocado become a calm, continuous AI cybersecurity illustration: incoming signals converge on a living neural core, then a restrained light passes through evidence, replay, and decision. The story remains legible in a still frame and on small screens.

## Context and boundaries

Work on a new branch from the deployed `main` commit. The homepage currently uses `src/components/commercial-hero-visual.tsx`, the approved transparent brain/avocado PNG, and `src/app/globals.css`. Preserve all three locales, product copy, route structure, and the existing Guardian SVG. This is a decorative conceptual animation, not customer telemetry or a claim of real-time detection. Do not add a production dependency, client-side timer, or audio.

## Progress

- [x] 2026-12-26: Inspected the deployed hero component, approved assets, existing motion, and reduced-motion rules.
- [x] 2026-12-26: Implemented the continuous signal/neural/evidence cycle without new dependencies or copy changes.
- [x] 2026-12-26: Validated content, routes, types, lint, webpack build, static export, reduced motion, desktop/mobile appearance, and three homepage locales.

## Surprises & Discoveries

- The brain/avocado is a transparent 384 × 384 PNG, so a duplicate image can provide a narrow luminous sweep without re-creating or altering the approved art.
- The existing hero connector plays only once; it can be folded into the same low-frequency loop as the brain and output states.
- The standard local Turbopack build cannot bind a process port in this restricted environment; `next build --webpack` compiled all 52 pages, including the GitHub Pages static export.
- Browser inspection at 375px showed a centered brain, readable outcome cards, and no horizontal overflow. Emulating reduced motion set animated durations to the global near-zero fallback, and the duplicate glint remained invisible.

## Decision Log

- Use CSS-only 16-second motion on the existing raster art and surrounding decorative layers. This avoids a canvas loop or a new client bundle and keeps the original still image available when motion is reduced.
- Keep signal labels and outcome labels unchanged. Motion conveys direction and sequence, not measurements, attack alerts, or an automated decision.

## Implementation plan

In `src/components/commercial-hero-visual.tsx`, add decorative ring, motes, a masked duplicate of the approved brain image, and semantic classes to existing input and output chips. In `src/app/globals.css`, coordinate a gentle continuous cycle: source acknowledgement, signal descent, neural shimmer, and output handoff. Ensure all animated pieces stop under `prefers-reduced-motion: reduce`. Keep all explanatory text visible without the animation.

## Validation and acceptance

Run `npm run verify:content`, `npm run verify:routes`, `npm run typecheck`, `npm run lint`, and `npm run build` plus a GitHub Pages static build. Inspect the homepage in Traditional Chinese, English, and Japanese at desktop and phone widths. Confirm art alignment, no horizontal scroll, no flashing, readable text, one H1, and no console errors. Confirm reduced motion leaves a complete, static illustration.

## Rollback and recovery

Revert the focused component/CSS changes. No content, backend, authentication, or customer-data state changes occur.

## Outcomes & Retrospective

The 16-second visual cycle is implemented. The homepage still communicates its value in a static frame, while slow orbital motion, a masked neural shimmer, and sequential source/outcome acknowledgement add a conceptual signal-to-decision path. `npm run check`, `npm run build -- --webpack`, and the GitHub Pages webpack export plus language-tag post-step passed. Browser checks found one H1, no horizontal overflow, and no console errors in Traditional Chinese, English, and Japanese. The local Turbopack command is blocked by the environment's port-binding restriction, not a source compilation error. Production remains unchanged pending review and merge.
