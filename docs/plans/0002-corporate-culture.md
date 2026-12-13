# Publish Avocado.ai corporate culture in both languages

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

Visitors can read an original Traditional Chinese or English Avocado.ai culture page that explains how the company researches AI cybersecurity, co-creates security application components with customers, and turns validated capabilities into services and products. The page is reachable through company navigation and the footer without expanding the deliberately concise founders/contact page.

## Context and boundaries

The public portal uses Next.js static export and bilingual content in `src/content/site-content.json`, accessed through `src/content/content.ts`. The user supplied another company's values as a reference for level of clarity, not text to reproduce. This work does not claim certifications, customer outcomes, or an exclusive partner relationship. It does not alter the authenticated customer portal.

## Progress

- [x] 2026-12-13: Added original bilingual culture content, a dedicated company route, navigation, metadata, sitemap, and content/route validation checks.
- [x] 2026-12-13: Passed repository checks and both production build modes; inspected Traditional Chinese desktop/mobile and English mobile renders at true 375px, plus 320px overflow checks.
- [x] 2026-12-13: Published and verified the Traditional Chinese and English culture pages on the live portal.

## Surprises & Discoveries

- The existing founders page intentionally contains only roles, contact methods, and company information. Culture content belongs on a separate route so that prior editorial direction remains intact.
- Headless Chrome on macOS clamps a narrow `--window-size` to a 500px CSS viewport. Mobile validation therefore used Chrome device-metrics emulation to inspect actual 375px and 320px layouts; both had one H1 and no horizontal overflow.

## Decision Log

- Decision: use four values—integrity and evidence, research to practice, co-creation and productization, and accountable delivery—plus a short three-stage working model. Rationale: this reflects Avocado.ai's AI cybersecurity work and requested co-creation model without borrowing the reference company's ICIC framework or implying a semiconductor fabrication service.
- Decision: make `/company/culture` the company navigation destination, retain `/company/founders` in the footer, and add the culture page to both locale sitemaps. Rationale: the new culture page is discoverable while the founders page remains available and concise.

## Implementation plan

Add typed bilingual culture records to the content layer. Render a server-side page with one H1, four concise value cards, a three-stage security capability workflow, and one contact action. Add the route and localized metadata. Update company navigation, footer links, sitemap, content parity checks, and internal-route checks. Keep the page within the existing light/forest design system and avoid extra dependencies or client-side state.

## Validation and acceptance

Run `npm run verify:content`, `npm run verify:routes`, `npm run typecheck`, `npm run lint`, and `npm run build`, then run the GitHub Pages static-export build. Confirm `/zh-Hant/company/culture/` and `/en/company/culture/` have equivalent value IDs and workflow steps, working company/footer links, localized title/summary, one H1, and no horizontal overflow at mobile width. Confirm the founders page is unchanged.

## Rollback and recovery

Revert the focused culture-page commit to restore the former company navigation target. The content, component, route, and sitemap changes are self-contained; no customer data or migration is involved.

## Outcomes & Retrospective

The dedicated culture route now presents four Avocado.ai-specific values and a three-stage field-to-component-to-product workflow in both locales. The top-level company link reaches culture, while the founders contact page is unchanged and remains linked from the footer and culture closing panel. `npm run check`, `npm run build`, and `npm run build:pages` passed; generated routes and visual layouts were inspected at desktop and mobile sizes. GitHub Pages deployment and CI passed, and both live culture URLs returned HTTP 200 with the expected localized heading.
