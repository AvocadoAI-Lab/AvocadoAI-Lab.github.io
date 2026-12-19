import Image from "next/image";
import Link from "next/link";
import type { Locale, SiteContent } from "@/types/content";
import { localizedHref } from "@/lib/links";
import { basePath } from "@/lib/site";
import { ArrowIcon } from "@/components/icons";
import { AiChecksFigure, FintechServiceIcon, WorkflowFigure } from "@/components/fintech-illustrations";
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

      <section className="soft-grid py-16 sm:py-24" id="service-areas">
        <Container>
          <SectionHeader description={page.serviceSummary} eyebrow="SERVICE AREAS" title={page.serviceTitle} />
          <p className="mt-5 max-w-3xl rounded-lg border-l-4 border-avocado bg-white/85 px-5 py-4 text-sm leading-7 text-evidence">{page.serviceChoiceNote}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {page.services.map((service, index) => (
              <article className="relative overflow-hidden rounded-[1.5rem] border border-forest/12 bg-white p-7 shadow-[0_14px_36px_rgba(20,35,27,0.035)] sm:p-9" key={service.id}>
                <div className="absolute right-0 top-0 h-1 w-24 bg-avocado" />
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden="true" className="font-mono text-xs font-bold text-forest">{String(index + 1).padStart(2, "0")}</span>
                  <FintechServiceIcon id={service.id} />
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-graphite">{service.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-evidence sm:text-base">{service.description}</p>
                <div className="mt-6 border-t border-forest/10 pt-5">
                  <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">{page.serviceDeliverablesLabel}</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {service.deliverables.map((deliverable) => (
                      <li className="flex items-start gap-2 text-sm leading-6 text-graphite" key={deliverable}>
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-avocado" />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="dashboard-grid border-y border-forest/10 bg-[#f3f7ee] py-20 sm:py-28" id="financial-cyber-resilience">
        <Container>
          <SectionHeader className="max-w-3xl" description={page.operationsSummary} eyebrow={page.operationsEyebrow} title={page.operationsTitle} />
          <div className="mt-10">
            <Eyebrow>{page.workflowEyebrow}</Eyebrow>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-graphite">{page.workflowTitle}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-evidence">{page.workflowSummary}</p>
          </div>
          <div className="mt-6">
            <WorkflowFigure caption={page.workflowCaption} evidenceStates={page.evidenceStates} evidenceStatesTitle={page.evidenceStatesTitle} steps={page.workflowSteps} />
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {page.operationsItems.map((item, index) => (
              <article className="rounded-[1.25rem] border border-forest/12 bg-white/90 p-6" key={item.id}>
                <span aria-hidden="true" className="font-mono text-xs font-bold text-forest">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-graphite">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-evidence">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-5 rounded-[1.25rem] border border-forest/12 bg-white p-5 sm:items-center sm:p-6">
            <Image alt="" className="h-16 w-16 shrink-0 object-contain" height={80} src={`${basePath}/brand/sensel-guardian-wave.svg`} unoptimized width={80} />
            <div>
              <h3 className="text-lg font-semibold text-forest">{page.guardianAssistTitle}</h3>
              <p className="mt-1 text-sm leading-7 text-evidence">{page.guardianAssistSummary}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28" id="ai-assistant-checks">
        <Container>
          <SectionHeader className="max-w-3xl" description={page.aiChecksSummary} eyebrow={page.aiChecksEyebrow} title={page.aiChecksTitle} />
          <div className="mt-10"><AiChecksFigure caption={page.aiChecksCaption} checks={page.aiChecks} /></div>
          <p className="mt-6 rounded-[1.1rem] border-l-4 border-avocado bg-[#edf4e6] px-6 py-5 text-sm leading-7 text-evidence">{page.aiValidationNote}</p>
        </Container>
      </section>

      <section className="surface-grid bg-graphite py-20 text-warm-white sm:py-28">
        <Container>
          <SectionHeader description={page.processSummary} eyebrow="DELIVERY METHOD" inverse title={page.processTitle} />
          <div className="mt-10 rounded-[1.5rem] border border-white/15 bg-white/[0.055] p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-warm-white">{page.firstScopeTitle}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/70">{page.firstScopeSummary}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {page.firstScopeInputs.map((input) => (
                <div className="rounded-xl border border-white/12 bg-white/[0.055] p-5" key={input.id}>
                  <p className="text-base font-semibold text-avocado">{input.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">{input.description}</p>
                </div>
              ))}
            </div>
          </div>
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
          <div className="grid overflow-hidden rounded-[1.7rem] bg-forest text-warm-white lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-8 sm:p-12">
              <Eyebrow inverse>AVOCADO.AI × SENSEL</Eyebrow>
              <h2 className="mt-5 max-w-3xl text-balance text-2xl font-semibold leading-snug sm:text-3xl">{page.platformNote}</h2>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CtaLink cta={page.cta} locale={locale} />
                <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-warm-white hover:text-avocado" href={localizedHref(locale, page.platformLink.href)}>
                  {page.platformLink.label}<ArrowIcon />
                </Link>
              </div>
            </div>
            <figure className="flex flex-col bg-[#eff4e9] text-graphite">
              <Image alt={page.eventPhoto.alt} className="aspect-[4/3] w-full object-cover" height={1110} src={`${basePath}${page.eventPhoto.src}`} unoptimized width={1474} />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-sm font-medium sm:px-8">
                <span>{page.eventPhoto.caption}</span>
                <Link className="inline-flex min-h-11 items-center gap-2 font-bold text-forest hover:underline" href={`${localizedHref(locale, page.eventPhoto.href)}#event-records`}>
                  {page.eventPhoto.linkLabel}<ArrowIcon />
                </Link>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>
    </>
  );
}
