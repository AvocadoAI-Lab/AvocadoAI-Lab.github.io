import Link from "next/link";
import type { Locale, SiteContent } from "@/types/content";
import { localizedHref } from "@/lib/links";
import { ArrowIcon } from "@/components/icons";
import { Container, CtaLink, Eyebrow, PageHero, SectionHeader } from "@/components/ui";

export function CultureDetail({ locale, content }: { locale: Locale; content: SiteContent }) {
  const page = content.culturePage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} summary={page.summary} title={page.title} />

      <section className="soft-grid py-20 sm:py-28">
        <Container>
          <SectionHeader eyebrow={page.valuesEyebrow} title={page.valuesTitle} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {page.values.map((value, index) => (
              <article className="rounded-[1.8rem] border border-black/10 bg-white p-7 sm:p-9" key={value.id}>
                <span aria-hidden="true" className="font-mono text-xs font-bold text-forest">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-graphite">{value.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-evidence sm:text-base">{value.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="surface-grid bg-graphite py-20 text-warm-white sm:py-28">
        <Container>
          <SectionHeader description={page.modelSummary} eyebrow={page.modelEyebrow} inverse title={page.modelTitle} />
          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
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

      <section className="py-16 sm:py-20">
        <Container>
          <div className="rounded-[2rem] bg-forest p-8 text-warm-white sm:p-12">
            <Eyebrow inverse>AVOCADO.AI</Eyebrow>
            <h2 className="mt-5 max-w-3xl text-balance text-2xl font-semibold leading-snug sm:text-3xl">{page.closingStatement}</h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CtaLink cta={page.cta} locale={locale} />
              <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-warm-white hover:text-avocado" href={localizedHref(locale, page.foundersLink.href)}>
                {page.foundersLink.label}<ArrowIcon />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
