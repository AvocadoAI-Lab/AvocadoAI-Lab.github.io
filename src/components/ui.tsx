import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Cta, Locale } from "@/types/content";
import { localizedHref } from "@/lib/links";
import { basePath } from "@/lib/site";
import { ArrowIcon } from "@/components/icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-[var(--page-gutter)] ${className}`}>{children}</div>;
}

export function Eyebrow({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return <p className={`font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] ${inverse ? "text-avocado" : "text-forest"}`}>{children}</p>;
}

export function SectionHeader({ eyebrow, title, description, inverse = false, className = "" }: { eyebrow: string; title: string; description?: string; inverse?: boolean; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Eyebrow inverse={inverse}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-4xl ${inverse ? "text-warm-white" : "text-graphite"}`}>{title}</h2>
      {description ? <p className={`mt-4 max-w-2xl text-base leading-7 sm:text-lg ${inverse ? "text-white/80" : "text-evidence"}`}>{description}</p> : null}
    </div>
  );
}

const variants = {
  primary: "bg-avocado text-graphite hover:bg-[#b2dc5e] border-avocado shadow-[0_8px_22px_rgba(155,203,60,0.2)]",
  secondary: "bg-transparent text-current hover:bg-forest/5 border-forest/30",
  inverse: "bg-transparent text-warm-white hover:bg-white/10 border-white/45",
  text: "border-transparent bg-transparent px-0 text-forest hover:text-graphite",
};

export function CtaLink({ locale, cta, variant = "primary", className = "" }: { locale: Locale; cta: Cta; variant?: keyof typeof variants; className?: string }) {
  const href = localizedHref(locale, cta.href);
  const styles = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition ${variants[variant]} ${className}`;
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const children = <>{cta.label}<ArrowIcon /></>;

  return isExternal ? <a className={styles} href={href}>{children}</a> : <Link className={styles} href={href}>{children}</Link>;
}

export function Tag({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${inverse ? "border-white/30 bg-white/10 text-white/85" : "border-forest/20 bg-white/90 text-graphite"}`}>{children}</span>;
}

export function PageHero({ eyebrow, title, summary, actions }: { eyebrow: string; title: string; summary: string; actions?: ReactNode }) {
  return (
    <section className="page-hero relative isolate overflow-hidden border-b border-forest/30 py-16 text-warm-white sm:py-24">
      <div aria-hidden="true" className="commercial-hero-grid pointer-events-none absolute inset-0" />
      <Container>
        <div className="relative grid gap-10 md:grid-cols-[minmax(0,1fr)_12rem] md:items-center lg:gap-16">
          <div>
            <Eyebrow inverse>{eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-warm-white sm:text-5xl lg:text-6xl">{title}</h1>
            <div aria-hidden="true" className="mt-7 h-1 w-16 rounded-full bg-avocado" />
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">{summary}</p>
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          <div aria-hidden="true" className="page-guardian-enter relative hidden h-48 w-48 place-items-center overflow-hidden rounded-[2rem] border border-avocado/30 bg-white/[0.06] shadow-[0_24px_60px_rgba(0,0,0,0.22)] md:grid">
            <div className="absolute h-36 w-36 rounded-full border border-avocado/25" />
            <div className="absolute h-28 w-28 rounded-full border border-avocado/20" />
            <Image alt="" className="guardian-greeting relative h-32 w-32 object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.32)]" height={144} src={`${basePath}/brand/sensel-guardian-wave.svg`} unoptimized width={144} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CheckList({ items, inverse = false }: { items: string[]; inverse?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li className={`flex gap-3 text-sm leading-6 sm:text-base ${inverse ? "text-white/85" : "text-evidence"}`} key={item}>
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-avocado" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
