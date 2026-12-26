# Guardian motion and Japanese portal

This ExecPlan follows `PLANS.md`.

## Purpose and user-visible outcome

Visitors see a refined, playful SenseL Guardian that gently acknowledges activity without obscuring information. Solution and field-case surfaces gain meaningful, restrained process motion. Japanese readers can navigate the same public routes and content as Traditional Chinese and English readers.

## Context and boundaries

Work from the current GitHub `main` snapshot on a review branch. Preserve approved public claims, case maturity labels, images, PDF downloads, security headers, and the public-only site boundary. Motion is decorative, CSS-first, non-essential, reduced-motion-safe, and never presents simulated customer telemetry as fact. Japanese copy is a translation of published English copy; no new product promise or customer claim is added. Existing PDF assets remain in their original languages and are clearly labelled.

## Progress

- [x] 2026-12-26: Inspected current locale model, content, Guardian asset, solution and case pages, and motion rules.
- [x] 2026-12-26: Added a finite Guardian wave/blink/bob and solution/case story routes with reduced-motion fallback.
- [x] 2026-12-26: Added translated Japanese content, three-way route-preserving navigation, metadata, and parity checks.
- [x] 2026-12-26: Validated content, routes, types, lint, standalone and static builds, static `lang` tags, and Japanese desktop/375px case layouts.
- [x] 2026-12-26: Published draft PR #2 for copy and visual review; production remains unchanged.

## Surprises & Discoveries

- The current Guardian is one SVG with baked-in arm and face elements, so animation needed small internal SVG groups rather than distorting the whole character.
- English content has about 982 string leaves; protected identifiers, links, file paths, and claim IDs must not be translated.
- The Japanese machine-assisted draft required manual correction of brand names, download languages, and evidence/Agent Assurance terms. The downloadable PDFs remain English or Traditional Chinese; no Japanese PDF is implied.
- The shared Next.js root renders `html lang="zh-Hant"` in static source for every locale, even though runtime language and hreflang are correct. A small post-export step corrects the static HTML for `en` and `ja` so browsers do not auto-translate the wrong language.
- The local Chrome profile auto-translated Japanese text into Chinese during visual review. Structural checks used the built Japanese HTML and accessibility tree, while browser layout checks were limited to one H1, controls, and absence of horizontal overflow.

## Decision Log

- Keep all explanatory text visible without animation. Allow subtle finite arrival effects and user-triggered hover/focus responses; avoid perpetual motion when reduced-motion is requested.
- Use the published English content as the Japanese translation base; explicitly preserve stable identifiers and URLs. Human-review key product and evidence language before publication.
- Keep the existing approved Guardian SVG and animate internal arm/eye groups in two finite greeting cycles. Add a finite bob to existing placements; do not add an animation library.
- Apply a deterministic post-export language-tag correction to the static GitHub Pages output instead of changing the root layout or adding client-side routing.

## Implementation plan

Add motion groups to the existing approved Guardian SVG for a small greeting and blink. Add restrained flow motion to homepage solution cards and field-case progression, while keeping content semantic. Extend the content adapter with a Japanese locale, translate public page copy, add three-way locale navigation and metadata, and update route/content parity checks. Avoid new production dependencies.

## Validation and acceptance

Run repository quality gates and GitHub Pages static build. Check `zh-Hant`, `en`, and `ja` homepage, solution, case, Agent Assurance, and contact routes at desktop and mobile widths. Confirm one H1 per page, Japanese language and metadata, locale switching, stable PDF links and claim statuses, no horizontal overflow, functional links, visible focus, and no essential information dependent on animation. Verify reduced-motion CSS disables all animations.

## Rollback and recovery

Revert the focused PR. No backend or customer data changes occur.

## Outcomes & Retrospective

Motion and Japanese route/content work are implemented and published in draft PR #2. Content, route, type, and lint checks pass; both `next build --webpack` and GitHub Pages static export pass with 52 generated pages. The export language post-step sets 15 pages each to `zh-Hant`, `en`, and `ja`. Japanese homepage and case layouts were checked at desktop and 375px without horizontal overflow. A native Japanese marketing and technical-language review is recommended before merging the draft PR. Production remains unchanged.
