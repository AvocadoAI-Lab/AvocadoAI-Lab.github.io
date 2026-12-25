import type { SiteContent } from "@/types/content";

export function AgentActionVisual({ page }: { page: SiteContent["agentAssurancePage"] }) {
  return (
    <figure className="agentic-flow-surface hero-visual-enter relative isolate overflow-hidden rounded-[1.75rem] border border-avocado/30 p-5 text-warm-white shadow-[0_28px_65px_rgba(0,0,0,0.25)] sm:p-7">
      <div aria-hidden="true" className="surface-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative flex items-center justify-between gap-4 border-b border-white/20 pb-4">
        <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.15em] text-avocado">{page.visualLabel}</p>
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-avocado shadow-[0_0_0_5px_rgba(156,203,59,0.15)]" />
      </div>
      <ol className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {page.architectureSteps.map((step, index) => (
          <li className={`min-w-0 rounded-[1rem] border px-3 py-4 sm:px-4 sm:py-5 ${index === 2 ? "border-avocado/55 bg-[#20542f]" : "border-white/20 bg-white/[0.06]"}`} key={step.number}>
            <span className="font-mono text-xs font-bold text-avocado">{step.number}</span>
            <p className="mt-4 text-base font-semibold tracking-[-0.025em] text-warm-white sm:text-lg">{step.title}</p>
          </li>
        ))}
      </ol>
      <figcaption className="relative mt-5 border-t border-white/20 pt-4 text-xs leading-5 text-white/80">{page.visualCaption}</figcaption>
    </figure>
  );
}
