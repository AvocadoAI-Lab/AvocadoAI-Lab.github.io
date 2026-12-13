import Link from "next/link";
import type { Locale, SiteContent } from "@/types/content";
import { localizedHref } from "@/lib/links";
import { ArrowIcon } from "@/components/icons";
import { Container, CtaLink, Eyebrow, PageHero, SectionHeader } from "@/components/ui";

export function FintechAssuranceDetail({ locale, content }: { locale: Locale; content: SiteContent }) {
  const page = content.fintechAssurancePage;

  return (
    <>
      <PageHero
        actions={<CtaLink cta={page.cta} locale={locale} />}
        eyebrow={page.eyebrow}
        summary={page.summary}
        title={page.title}
      />

      <section className="soft-grid py-20 sm:py-28">
        <Container>
          <SectionHeader description={page.serviceSummary} eyebrow="SERVICE AREAS" title={page.serviceTitle} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {page.services.map((service, index) => (
              <article className="rounded-[1.8rem] border border-black/10 bg-white p-7 sm:p-9" key={service.id}>
                <span aria-hidden="true" className="font-mono text-xs font-bold text-forest">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-graphite">{service.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-evidence sm:text-base">{service.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="surface-grid bg-graphite py-20 text-warm-white sm:py-28">
        <Container>
          <SectionHeader description={page.processSummary} eyebrow="DELIVERY METHOD" inverse title={page.processTitle} />
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {page.steps.map((step, index) => (
              <li className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-7" key={step.id}>
                <span aria-hidden="true" className="font-mono text-xs font-bold text-avocado">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeader eyebrow="EVIDENCE & BOUNDARIES" title={page.outputsTitle} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.outputs.map((output) => (
              <li className="flex gap-4 rounded-[1.3rem] border border-black/10 bg-white p-5 text-sm font-semibold leading-7 text-graphite sm:text-base" key={output}>
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-forest" />
                <span>{output}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-[1.6rem] border border-black/10 bg-[#edf2e9] p-7 sm:p-9">
            <h3 className="text-xl font-semibold text-graphite">{page.boundaryTitle}</h3>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-evidence sm:text-base">{page.boundaryNote}</p>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="rounded-[2rem] bg-forest p-8 text-warm-white sm:p-12">
            <Eyebrow inverse>AVOCADO.AI × SENSEL</Eyebrow>
            <h2 className="mt-5 max-w-3xl text-balance text-2xl font-semibold leading-snug sm:text-3xl">{page.platformNote}</h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CtaLink cta={page.cta} locale={locale} />
              <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-warm-white hover:text-avocado" href={localizedHref(locale, page.platformLink.href)}>
                {page.platformLink.label}<ArrowIcon />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
