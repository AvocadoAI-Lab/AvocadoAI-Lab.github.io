import Link from "next/link";
import type { Locale, SiteContent } from "@/types/content";
import { alternateLocale, localizedHref } from "@/lib/links";
import { Logo } from "@/components/logo";
import { MenuIcon } from "@/components/icons";
import { CtaLink, Container } from "@/components/ui";

export function SiteHeader({ locale, content, currentPath = "" }: { locale: Locale; content: SiteContent; currentPath?: string }) {
  const alternate = alternateLocale(locale);
  const alternatePath = `/${alternate}${currentPath}`;

  return (
    <header className="sticky top-0 z-50 border-b border-forest/20 bg-white/96 shadow-[0_8px_28px_rgba(16,23,20,0.08)] backdrop-blur-xl">
      <Container className="flex min-h-18 items-center justify-between gap-4">
        <Logo locale={locale} />

        <nav aria-label={locale === "zh-Hant" ? "主要導覽" : "Primary navigation"} className="hidden items-center gap-5 xl:flex">
          {content.navigation.items.map((item) => (
            <Link
              aria-current={item.href.startsWith("/") && currentPath.startsWith(item.href) ? "page" : undefined}
              className="text-sm font-semibold text-graphite transition hover:text-forest aria-[current=page]:text-forest aria-[current=page]:underline aria-[current=page]:underline-offset-8"
              href={localizedHref(locale, item.href)}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link aria-label={`${content.navigation.localeLabel}: ${alternate}`} className="rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-graphite hover:bg-forest/5 hover:text-forest" href={alternatePath}>{alternate === "en" ? "EN" : "繁中"}</Link>
          <CtaLink cta={content.navigation.primaryCta} locale={locale} />
        </div>

        <details className="relative xl:hidden">
          <summary aria-label={content.navigation.menuLabel} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-forest/30 bg-white text-graphite">
            <MenuIcon />
          </summary>
          <div className="absolute right-0 top-14 w-[min(88vw,22rem)] rounded-3xl border border-forest/20 bg-warm-white p-5 shadow-2xl">
            <nav aria-label={locale === "zh-Hant" ? "行動版導覽" : "Mobile navigation"} className="flex flex-col">
              {content.navigation.items.map((item) => (
                <Link className="border-b border-forest/20 py-3 text-base font-semibold text-graphite" href={localizedHref(locale, item.href)} key={item.label}>{item.label}</Link>
              ))}
              <Link className="border-b border-forest/20 py-3 text-base font-semibold text-graphite" href={alternatePath}>{alternate === "en" ? "English" : "繁體中文"}</Link>
              <CtaLink className="mt-3 w-full" cta={content.navigation.primaryCta} locale={locale} />
            </nav>
          </div>
        </details>
      </Container>
    </header>
  );
}
