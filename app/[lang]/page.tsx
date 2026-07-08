import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/i18n/get-dictionary";
import { PortfolioPage } from "@/components/portfolio/portfolio-page";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangHome({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <PortfolioPage />;
}
