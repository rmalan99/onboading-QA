"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/use-i18n";

export function LanguageSwitcher() {
  const { lang, dict } = useI18n();
  const target = lang === "es" ? "en" : "es";
  return (
    <Link
      href={`/${target}`}
      aria-label={dict.nav.switchLanguage}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-edge bg-surface/80 backdrop-blur text-sm font-semibold text-text hover:border-accent hover:text-accent transition-colors"
    >
      <span className="font-mono text-xs text-text-mute">{dict.nav.switchLanguageShort}</span>
      <span>{dict.nav.switchLanguage}</span>
    </Link>
  );
}
