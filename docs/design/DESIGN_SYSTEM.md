# Design System — Avocado.ai Portal V2

## Design personality

The interface should feel calm, technical, evidence-driven, and enterprise-ready. It should avoid generic hacker photography, glowing lock icons, and Matrix-style decoration. Visual meaning should come from signal flow, evidence relationships, validation states, and real approved product or field imagery. The owner-approved neural-brain illustration and static SenseL Guardian may serve as brand accents, never as substitutes for evidence or as implied product controls.

## Core color tokens

- Graphite `#14231B`: primary dark surface and enterprise credibility.
- Deep Forest `#20542F`: platform and trust emphasis, darkened so small avocado-green labels remain readable.
- Avocado Green `#9CCB3B`: primary action and verified-success accent.
- Warm White `#F8FAF5`: primary light surface.
- Evidence Gray `#47584B`: metadata and secondary copy with stronger contrast on mist surfaces.
- Signal Amber `#D99A2B`: warning, gap, or pending-validation state.

Green must not be used as the only indication of success. Pair state color with text or an icon.

## Typography

Use a system-first sans-serif stack until approved web fonts and performance budgets are selected. Chinese and English hierarchy must be visually equivalent. Use a monospace stack only for event IDs, technical labels, and compact evidence metadata.

## Layout

Use a maximum content width around 1200px, generous section spacing, and a twelve-column desktop grid. On mobile, preserve the hierarchy of category, outcome, proof, and CTA; decorative diagrams may simplify but must not hide meaning.

Shared public pages use the SenseL-inspired light mist/grid field, restrained white cards, distinct forest borders, dark ink-green headings, lime action accents, and a static Guardian illustration. Pale sections must be distinct from their cards without relying on shadow alone. Authenticated dashboard controls and tenant data are not part of the public design system.

The homepage may use a deeper graphite-to-forest commercial stage to make the positioning and first-contact action immediately clear. Its neural-brain/Guardian workflow is a labelled conceptual illustration, not a screenshot or a live system state. A three-part buyer-value rail explains authorized signals, reviewable evidence, and human decisions; it is not a customer-results or trust-logo bar. The next engagement section invites a scoped first use case without promising a fixed package, delivery time, or outcome. Product cards keep distinct entry points for the SenseL family and AvocadoNDR E200, followed by the existing market solutions.

Detail pages now open on the same graphite-to-forest brand stage, with a restrained grid and a Guardian accent. This creates a clear product entry without importing a competitor's accent colors, screenshots, or badges. Agent Assurance adds an HTML/CSS action-validation map built from its own six approved steps; the diagram is visibly labelled conceptual and must never be mistaken for live telemetry or a shipped feature interface. Its short section navigation uses real anchors, keyboard focus, and a horizontal mobile overflow rather than hidden content or auto-advancing interaction.

## Component set

- Site header with locale switch and one primary CTA.
- Hero with semantic headline and nonessential platform visual.
- Buyer-value rail with scoped, non-quantified capability statements; genuine evidence keeps its maturity label.
- Problem card.
- Closed-loop step.
- Solution card.
- Field-proof card with engagement status.
- Founder card supporting photography or initials fallback.
- Integration chip.
- Trust-control card.
- Resource card.
- CTA panel.
- Footer with legal and security links.

## Founder presentation

Rain and Eric should be presented at equal visual weight. The composition should express complementary responsibility: market, strategy, customers, and ecosystem on Rain's side; architecture, AI security, validation, and product engineering on Eric's side. A central line can communicate `Market Need → SenseL Platform → Field Evidence`.

Approved photography should use consistent lighting, crop, tone, and formality. Generated portraits are not acceptable for official founder identity.

## Motion

Motion may clarify signal-to-evidence progression but must not be required to understand the page. A finite Guardian greeting (wave, blink, small bob), short hover/focus feedback on solution and case steps, a one-time hero signal sweep, and a manually selected gallery-image fade are appropriate. Respect `prefers-reduced-motion`; avoid continuous particles, endless loops, and simulated live telemetry. The Guardian remains a decorative brand asset with empty alt text beside complete visible copy.

The public locale set is Traditional Chinese, English, and Japanese. Japanese routes mirror the same published content and stable case/technology statuses; PDF download labels must state the actual document language. Locale switching preserves the current route and uses visible names for all three languages.

## Accessibility

Maintain semantic headings, at least 4.5:1 for normal text, visible keyboard focus with a dark outline on light surfaces and a light outline on dark surfaces, 44px touch targets, descriptive links, form labels, reduced-motion handling, and meaningful reading order. Decorative visuals use `aria-hidden`.
