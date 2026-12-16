# Publish Avocado.ai corporate culture in both languages

This ExecPlan is maintained under `PLANS.md`.

## Purpose and user-visible outcome

Visitors can read an original Traditional Chinese or English Avocado.ai culture page centered on integrity, commitment, practical innovation, and customer trust. It explains the company's attitude toward AI cybersecurity research, customer relationships, and responsible delivery, with co-created components, services, and products as an expression of those values rather than the page's organizing workflow. The page is reachable through company navigation and the footer without expanding the deliberately concise founders/contact page.

## Context and boundaries

The public portal uses Next.js static export and bilingual content in `src/content/site-content.json`, accessed through `src/content/content.ts`. The user supplied another company's values as a reference for level of clarity, not text to reproduce. This work does not claim certifications, customer outcomes, or an exclusive partner relationship. It does not alter the authenticated customer portal.

## Progress

- [x] 2026-12-13: Added original bilingual culture content, a dedicated company route, navigation, metadata, sitemap, and content/route validation checks.
- [x] 2026-12-13: Passed repository checks and both production build modes; inspected Traditional Chinese desktop/mobile and English mobile renders at true 375px, plus 320px overflow checks.
- [x] 2026-12-13: Published and verified the Traditional Chinese and English culture pages on the live portal.
- [x] 2026-12-16: Reframed both locales around integrity, commitment, innovation, and customer trust, using original Avocado.ai language.
- [x] 2026-12-16: Replaced the ordered delivery model with a concise company-philosophy statement; verified content parity, builds, and mobile layout.
- [x] 2026-12-16: Published the revised culture page and verified both live locales.

## Surprises & Discoveries

- The existing founders page intentionally contains only roles, contact methods, and company information. Culture content belongs on a separate route so that prior editorial direction remains intact.
- Headless Chrome on macOS clamps a narrow `--window-size` to a 500px CSS viewport. Mobile validation therefore used Chrome device-metrics emulation to inspect actual 375px and 320px layouts; both had one H1 and no horizontal overflow.
- On 2026-12-16, the ordered Define/Build/Evolve cards were found to foreground the productization process rather than the founder's requested attitude and philosophy. The revision replaces them with one statement about responsibility for facts, commitments, and customers.

## Decision Log

- Decision: use four values—integrity and evidence, research to practice, co-creation and productization, and accountable delivery—plus a short three-stage working model. Rationale: this reflects Avocado.ai's AI cybersecurity work and requested co-creation model without borrowing the reference company's ICIC framework or implying a semiconductor fabrication service.
- Decision: make `/company/culture` the company navigation destination, retain `/company/founders` in the footer, and add the culture page to both locale sitemaps. Rationale: the new culture page is discoverable while the founders page remains available and concise.
- Decision (2026-12-16): retain four core values but recast them as integrity, accountable commitment, practical innovation, and customer trust; do not label the framework ICIC or reuse the reference company's distinctive statements. Rationale: the user wants a similar emphasis on attitude and business philosophy, expressed as Avocado.ai's own culture.
- Decision (2026-12-16): replace the numbered Define/Build/Evolve workflow with a single philosophy panel. Rationale: a process diagram makes the page sound like product documentation, while the requested culture page should explain how the team chooses to act.

## Implementation plan

Maintain typed bilingual culture records in the content layer. Render a server-side page with one H1, four values, a company-philosophy statement, and one contact action. The route, navigation, founders page, and overall light/forest design stay unchanged. The content checks require the same four value IDs in both locales and a concise metadata summary. No new dependencies or client-side state are introduced.

## Validation and acceptance

Run `npm run check`, `npm run build`, and `npm run build:pages`. Confirm `/zh-Hant/company/culture/` and `/en/company/culture/` have equivalent value IDs, a localized philosophy statement, working company/footer links, localized title/summary, one H1, and no horizontal overflow at 320px and 375px. Confirm the founders page is unchanged.

## Rollback and recovery

Revert the focused culture-page commit to restore the former company navigation target. The content, component, route, and sitemap changes are self-contained; no customer data or migration is involved.

## Outcomes & Retrospective

The original bilingual culture page was published on 2026-12-13 with four values and a three-stage workflow. The 2026-12-16 revision recasts the four values as Integrity, Commitment, Practical Innovation, and Customer Trust and replaces the workflow with a statement of company philosophy. The founders contact page and navigation remain unchanged. `npm run check`, `npm run build`, and `npm run build:pages` passed; Chinese and English pages had one H1 and no horizontal overflow at true 375px, while Chinese also passed at 320px. GitHub CI and Pages deployment passed for commit `e7d1973`; both live culture URLs showed the new localized heading.
