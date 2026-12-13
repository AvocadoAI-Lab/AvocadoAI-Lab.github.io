import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FintechAssuranceDetail } from "@/components/fintech-assurance-detail";
import { PageShell } from "@/components/page-shell";
import { getSiteContent, isLocale } from "@/content/content";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = getSiteContent(locale).fintechAssurancePage;
  return pageMetadata({ locale, title: page.title, description: page.summary, path: "/services/fintech-ai-security-assurance" });
}

export default async function FintechAssurancePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getSiteContent(locale);
  return <PageShell content={content} currentPath="/services/fintech-ai-security-assurance" locale={locale}><FintechAssuranceDetail content={content} locale={locale} /></PageShell>;
}
