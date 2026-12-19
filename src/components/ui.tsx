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
    <section className="page-hero border-b border-forest/20 py-14 sm:py-20">
      <Container>
        <div className="relative grid max-w-5xl overflow-hidden rounded-[1.7rem] border border-forest/20 bg-white p-7 shadow-[0_18px_55px_rgba(20,35,27,0.08)] sm:p-10 md:grid-cols-[minmax(0,1fr)_9rem] md:items-center md:gap-6 lg:p-12">
          <div className="absolute right-0 top-0 h-1 w-40 bg-avocado" />
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.045em] text-graphite sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-evidence sm:text-lg">{summary}</p>
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          <div aria-hidden="true" className="page-guardian-enter hidden h-36 w-36 place-items-center rounded-[1.3rem] border border-forest/20 bg-[#f3f7ee] md:grid">
            <Image alt="" className="h-28 w-28 object-contain" height={128} src={`${basePath}/brand/sensel-guardian-wave.svg`} unoptimized width={128} />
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
