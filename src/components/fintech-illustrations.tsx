import Image from "next/image";
import type { ReactNode } from "react";
import { basePath } from "@/lib/site";
import type { CultureItem } from "@/types/content";

export function FintechServiceIcon({ id }: { id: string }) {
  let artwork: ReactNode;

  switch (id) {
    case "code-review":
      artwork = <>
        <rect x="8" y="11" width="48" height="42" rx="9" />
        <path d="m25 25-7 7 7 7m14-14 7 7-7 7m-4-18-6 22" />
      </>;
      break;
    case "ai-red-team":
      artwork = <>
        <circle cx="30" cy="34" r="21" />
        <circle cx="30" cy="34" r="12" />
        <circle cx="30" cy="34" r="3" fill="currentColor" stroke="none" />
        <path d="m49 9-17 23m12-23h5v5" />
      </>;
      break;
    case "defensive-ai":
      artwork = <>
        <path d="M32 7 51 15v15c0 13-7 22-19 27C20 52 13 43 13 30V15L32 7Z" />
        <circle cx="23" cy="31" r="3" />
        <circle cx="40" cy="25" r="3" />
        <circle cx="39" cy="41" r="3" />
        <path d="m26 30 11-4m-11 7 10 7" />
      </>;
      break;
    case "team-enablement":
      artwork = <>
        <path d="M32 51c-6-4-12-6-22-6V13c9 0 16 2 22 6 6-4 13-6 22-6v32c-10 0-16 2-22 6Z" />
        <path d="M32 19v32M16 23c4 0 7 1 10 2m-10 7c4 0 7 1 10 2m12-9c3-2 6-2 10-2m-10 11c3-2 6-2 10-2" />
      </>;
      break;
    default:
      artwork = <>
        <circle cx="32" cy="32" r="22" />
        <path d="M21 32h22m-11-11v22" />
      </>;
  }

  return (
    <span aria-hidden="true" className="inline-grid h-16 w-16 shrink-0 place-items-center rounded-[1.1rem] border border-forest/10 bg-[#eef5e4] text-forest">
      <svg className="h-11 w-11" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 64 64">
        {artwork}
      </svg>
    </span>
  );
}

export function WorkflowFigure({
  steps,
  caption,
  evidenceStates,
  evidenceStatesTitle,
}: {
  steps: CultureItem[];
  caption: string;
  evidenceStates: CultureItem[];
  evidenceStatesTitle: string;
}) {
  return (
    <figure>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <li className={`relative min-w-0 overflow-visible rounded-[1.35rem] border p-5 shadow-[0_12px_30px_rgba(20,35,27,0.045)] sm:p-6 ${isLast ? "border-forest bg-forest text-warm-white" : "border-forest/12 bg-white text-graphite"}`} key={step.id}>
              <span aria-hidden="true" className={`absolute inset-x-5 top-0 h-1 rounded-b-full ${isLast ? "bg-avocado" : "bg-[#bcd78a]"}`} />
              <div className="flex items-center justify-between gap-3">
                <span aria-hidden="true" className={`grid h-10 w-10 place-items-center rounded-full border font-mono text-xs font-bold ${isLast ? "border-avocado/60 bg-avocado text-graphite" : "border-forest/15 bg-[#eff5e7] text-forest"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className={`h-px min-w-5 flex-1 ${isLast ? "bg-avocado/45" : "bg-forest/15"}`} />
                <svg aria-hidden="true" className={`h-5 w-5 shrink-0 ${isLast ? "text-avocado" : "text-forest"}`} fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d={isLast ? "m5 12 5 5L20 7" : "M4 12h15m-6-6 6 6-6 6"} />
                </svg>
              </div>
              <h4 className="mt-6 text-lg font-semibold tracking-[-0.025em]">{step.title}</h4>
              <p className={`mt-3 text-sm leading-6 ${isLast ? "text-white/75" : "text-evidence"}`}>{step.description}</p>
              {!isLast ? <span aria-hidden="true" className="absolute -right-[0.85rem] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-forest/15 bg-white text-forest shadow-sm lg:grid">→</span> : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 rounded-[1.35rem] border border-forest/12 bg-white p-5 sm:p-6">
        <h4 className="text-base font-semibold text-graphite">{evidenceStatesTitle}</h4>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {evidenceStates.map((state, index) => (
            <li className={`rounded-xl border-l-4 bg-[#f7f9f4] px-4 py-3 ${index === 0 ? "border-forest" : index === 1 ? "border-signal-amber" : "border-evidence"}`} key={state.id}>
              <p className="text-sm font-bold text-graphite">{state.title}</p>
              <p className="mt-1 text-sm leading-6 text-evidence">{state.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-evidence">{caption}</figcaption>
    </figure>
  );
}

export function AiChecksFigure({ checks, caption }: { checks: CultureItem[]; caption: string }) {
  return (
    <figure className="grid gap-4 lg:grid-cols-[minmax(15rem,0.75fr)_minmax(0,1.25fr)]">
      <div aria-hidden="true" className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-[1.45rem] border border-forest/30 bg-graphite p-8">
        <div className="absolute h-64 w-64 rounded-full border border-avocado/25" />
        <div className="absolute h-48 w-48 rounded-full border border-avocado/40" />
        <div className="absolute h-36 w-36 rounded-full bg-avocado/10 blur-2xl" />
        <span className="absolute left-7 top-7 grid h-9 w-9 place-items-center rounded-full border border-avocado/40 bg-forest font-mono text-xs font-bold text-avocado">01</span>
        <span className="absolute right-7 top-7 grid h-9 w-9 place-items-center rounded-full border border-avocado/40 bg-forest font-mono text-xs font-bold text-avocado">02</span>
        <span className="absolute bottom-7 left-7 grid h-9 w-9 place-items-center rounded-full border border-avocado/40 bg-forest font-mono text-xs font-bold text-avocado">03</span>
        <span className="absolute bottom-7 right-7 grid h-9 w-9 place-items-center rounded-full border border-avocado/40 bg-forest font-mono text-xs font-bold text-avocado">04</span>
        <div className="relative grid h-36 w-36 place-items-center rounded-full border-[6px] border-avocado/70 bg-white shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
          <Image alt="" className="h-28 w-28 object-contain" height={128} src={`${basePath}/brand/sensel-guardian-wave.svg`} unoptimized width={128} />
        </div>
      </div>
      <ol className="grid gap-3 sm:grid-cols-2">
        {checks.map((check, index) => (
          <li className="rounded-[1.35rem] border border-forest/12 bg-white p-5 shadow-[0_10px_28px_rgba(20,35,27,0.035)] sm:p-6" key={check.id}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eaf3dd] font-mono text-xs font-bold text-forest">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-semibold tracking-[-0.025em] text-graphite">{check.title}</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-evidence">{check.description}</p>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-6 text-evidence lg:col-span-2">{caption}</figcaption>
    </figure>
  );
}
