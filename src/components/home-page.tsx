import Link from "next/link";
import type { IconName, Locale, SiteContent } from "@/types/content";
import { localizedHref } from "@/lib/links";
import { CommercialHeroVisual } from "@/components/commercial-hero-visual";
import { ArrowIcon, Icon } from "@/components/icons";
import { Container, CtaLink, Eyebrow, SectionHeader, Tag } from "@/components/ui";

const productIcons: IconName[] = ["validation", "signal", "evidence"];

export function HomePage({ locale, content }: { locale: Locale; content: SiteContent }) {
  const platformGroups = [
    content.platform.steps.slice(0, 2),
    content.platform.steps.slice(2, 4),
    content.platform.steps.slice(4, 6),
  ];

  return (
    <>
      <section className="commercial-hero relative isolate overflow-hidden border-b border-forest/25 py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="commercial-hero-grid pointer-events-none absolute inset-0" />
        <Container>
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            <div className="max-w-2xl py-2 lg:py-8">
              <Eyebrow inverse>{content.hero.eyebrow}</Eyebrow>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-warm-white sm:text-5xl lg:text-6xl">{content.hero.title}</h1>
              <div aria-hidden="true" className="mt-7 h-1 w-16 rounded-full bg-avocado" />
              <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">{content.hero.description}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <CtaLink cta={content.hero.primaryCta} locale={locale} />
                <CtaLink cta={content.hero.secondaryCta} locale={locale} variant="inverse" />
              </div>
            </div>
            <CommercialHeroVisual content={content.hero} />
          </div>

          <div className="relative mt-12 border-t border-white/20 pt-7">
            <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] text-avocado">{content.proof.label}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {content.proof.items.map((item, index) => (
                <li className="rounded-[1.1rem] border border-white/20 bg-white/[0.065] px-5 py-5" key={item.title}>
                  <p className="font-mono text-xs font-bold text-avocado">0{index + 1}</p>
                  <p className="mt-3 text-base font-semibold text-warm-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24" id="products">
        <Container>
          <SectionHeader description={content.productFamily.description} eyebrow={content.productFamily.eyebrow} title={content.productFamily.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {content.productFamily.items.map((item, index) => (
              <article className={`interactive-card group relative overflow-hidden rounded-[1.6rem] border p-7 sm:p-8 ${index === 0 ? "border-forest bg-forest text-warm-white shadow-[0_18px_50px_rgba(24,75,60,0.16)]" : "border-forest/20 bg-[#f2f6ee] text-graphite"}`} key={item.id}>
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${index === 0 ? "bg-avocado" : "bg-forest/45"}`} />
                <div className="flex items-start justify-between gap-4">
                  <div aria-hidden="true" className={`grid h-12 w-12 place-items-center rounded-2xl ${index === 0 ? "border border-avocado/40 bg-avocado/10 text-avocado" : "border border-forest/20 bg-white text-forest"}`}>
                    <Icon className="h-6 w-6" name={productIcons[index]} />
                  </div>
                  <span aria-hidden="true" className={`font-mono text-4xl font-black tracking-[-0.08em] ${index === 0 ? "text-white/20" : "text-forest/20"}`}>0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h3>
                <p className={`mt-4 text-sm leading-7 ${index === 0 ? "text-white/85" : "text-evidence"}`}>{item.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => <Tag inverse={index === 0} key={tag}>{tag}</Tag>)}
                </div>
                <Link className={`mt-8 inline-flex min-h-11 items-center gap-2 border-t pt-4 text-sm font-bold ${index === 0 ? "border-white/20 text-avocado" : "border-forest/20 text-forest"}`} href={localizedHref(locale, item.href)}>{item.linkLabel}<ArrowIcon /></Link>
              </article>
            ))}
          </div>
          <article className="interactive-card mt-5 grid gap-5 rounded-[1.6rem] border border-forest/20 bg-white p-7 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-2xl bg-graphite font-mono text-sm font-bold text-avocado">E200</div>
            <div>
              <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">{content.ndrE200Page.homeEyebrow}</p>
              <h3 className="mt-2 text-xl font-semibold">{content.ndrE200Page.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-evidence">{content.ndrE200Page.homeSummary}</p>
            </div>
            <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest" href={localizedHref(locale, "/products/ndr-e200")}>{content.ndrE200Page.homeLinkLabel}<ArrowIcon /></Link>
          </article>
        </Container>
      </section>

      <section className="border-y border-forest/15 bg-[#e9f1e4] py-20 sm:py-24" id="engagement">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
            <div>
              <Eyebrow>{content.commercialJourney.eyebrow}</Eyebrow>
              <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.04em] text-graphite sm:text-4xl">{content.commercialJourney.title}</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-evidence">{content.commercialJourney.description}</p>
              <div className="mt-8"><CtaLink cta={content.commercialJourney.cta} locale={locale} /></div>
            </div>
            <ol className="grid gap-3">
              {content.commercialJourney.steps.map((step, index) => (
                <li className="grid gap-4 rounded-[1.3rem] border border-forest/20 bg-white p-5 shadow-[0_12px_30px_rgba(20,35,27,0.045)] sm:grid-cols-[3rem_1fr] sm:p-6" key={step.id}>
                  <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-forest font-mono text-xs font-bold text-avocado">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-graphite">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-evidence">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-forest/15 bg-white py-20 sm:py-24" id="solutions">
        <Container>
          <SectionHeader description={content.solutionsSection.description} eyebrow={content.solutionsSection.eyebrow} title={content.solutionsSection.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {content.solutions.map((solution, index) => (
              <article className="interactive-card group rounded-[1.6rem] border border-forest/20 bg-[#f4f7f1] p-7" key={solution.slug}>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">{solution.kicker}</p>
                  <span className="font-mono text-xs font-bold text-evidence">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">{solution.title}</h3>
                <p className="mt-4 text-sm leading-7 text-evidence sm:text-base">{solution.homeSummary}</p>
                <ol className="story-route mt-6 space-y-2 border-t border-forest/15 pt-5">
                  {solution.process.slice(0, 3).map((step, stepIndex) => <li className="story-route-step flex items-start gap-3 text-xs font-semibold leading-5 text-forest" key={step}><span className="story-route-dot grid h-6 w-6 shrink-0 place-items-center rounded-full border border-forest/35 bg-white font-mono text-[0.65rem]">0{stepIndex + 1}</span><span>{step}</span></li>)}
                </ol>
                <Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-forest" href={localizedHref(locale, `/solutions/${solution.slug}`)}>{locale === "zh-Hant" ? "查看解決方案" : locale === "ja" ? "ソリューションを見る" : "Explore solution"}<ArrowIcon /></Link>
              </article>
            ))}
          </div>
          <article className="interactive-card mt-5 flex flex-col gap-6 rounded-[1.6rem] border border-forest bg-forest p-7 text-warm-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-avocado">{content.fintechAssurancePage.homeEyebrow}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">{content.fintechAssurancePage.homeTitle}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85 sm:text-base">{content.fintechAssurancePage.homeSummary}</p>
            </div>
            <Link className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-avocado hover:text-warm-white" href={localizedHref(locale, "/services/fintech-ai-security-assurance")}>{content.fintechAssurancePage.homeLinkLabel}<ArrowIcon /></Link>
          </article>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="rounded-[2.5rem] bg-graphite p-7 text-warm-white sm:p-10 lg:p-12">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader description={content.platform.description} eyebrow={content.platform.eyebrow} inverse title={content.platform.title} />
              <CtaLink cta={content.platform.cta} locale={locale} variant="inverse" />
            </div>
            <ol className="mt-10 grid gap-3 lg:grid-cols-3">
              {platformGroups.map((steps, index) => (
                <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-6" key={steps[0]?.number ?? index}>
                  <p className="font-mono text-xs font-bold text-avocado">0{index + 1}</p>
                  <div className="mt-5 space-y-5">
                    {steps.map((step) => (
                      <div key={step.number}>
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-white/85">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-black/8 bg-white py-20 sm:py-24" id="case-studies">
        <Container>
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader description={content.caseStudies.description} eyebrow={content.caseStudies.eyebrow} title={content.caseStudies.title} />
            <CtaLink cta={content.caseStudies.cta} locale={locale} variant="secondary" />
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {content.caseStudies.items.map((item, index) => (
              <article className="group rounded-[1.6rem] border border-black/10 bg-[#f6f7f2] p-7" key={item.title}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">{item.sector}</p>
                  <span className="font-mono text-xs font-bold text-evidence">0{index + 1}</span>
                </div>
                <div className="mt-5"><Tag>{item.status}</Tag></div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-evidence">{item.summary}</p>
                <ol className="story-route mt-6 grid gap-2 border-t border-forest/15 pt-5 sm:grid-cols-3 lg:grid-cols-1">
                  {item.highlights.map((highlight, stepIndex) => <li className="story-route-step flex items-center gap-2 text-xs font-semibold leading-5 text-forest" key={highlight}><span className="story-route-dot grid h-6 w-6 shrink-0 place-items-center rounded-full border border-forest/35 bg-white font-mono text-[0.65rem]">0{stepIndex + 1}</span>{highlight}</li>)}
                </ol>
                <Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-forest" href={localizedHref(locale, `/case-studies#${item.id}`)}>{locale === "zh-Hant" ? "查看案例" : locale === "ja" ? "事例を見る" : "View case"}<ArrowIcon /></Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-black/9 bg-white p-7 sm:p-9">
              <SectionHeader description={content.trust.description} eyebrow={content.trust.eyebrow} title={content.trust.title} />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {content.trust.items.map((item) => (
                  <article className="border-t border-black/10 pt-5" key={item.title}>
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-avocado"><Icon className="h-5 w-5" name={item.icon} /></div>
                    <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-evidence">{item.description}</p>
                  </article>
                ))}
              </div>
              <div className="mt-8"><CtaLink cta={content.trust.cta} locale={locale} variant="secondary" /></div>
            </div>

            <div className="rounded-[2rem] bg-[#e7eee2] p-7 sm:p-9">
              <Eyebrow>{content.resources.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{content.resources.title}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-evidence sm:text-base">{content.resources.description}</p>
              <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
                {content.resources.items.slice(0, 3).map((item) => (
                  <article className="py-5" key={item.title}>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">{item.type}</p>
                        <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                      </div>
                      {item.status ? <Tag>{item.status}</Tag> : null}
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CtaLink cta={content.resources.cta} locale={locale} variant="secondary" />
                <CtaLink cta={content.technology.cta} locale={locale} variant="text" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 pt-4 sm:pb-24">
        <Container>
          <div className="rounded-[2.5rem] bg-forest p-8 text-warm-white sm:p-12 lg:p-14">
            <Eyebrow inverse>{content.finalCta.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-4xl text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">{content.finalCta.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">{content.finalCta.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink cta={content.finalCta.primaryCta} locale={locale} />
              <CtaLink cta={content.finalCta.secondaryCta} locale={locale} variant="inverse" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
