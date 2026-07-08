"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { HeroMenuCard } from "./hero-menu-card";

export function HeroSection() {
  const { dict } = useI18n();
  const h = dict.hero;
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="badge">
          <span className="dot" />
          {h.badge}
        </div>
        <h1>
          {h.titlePre} <span>{h.titleAccent}</span>
          {h.titlePost}
        </h1>
        <p className="lead">
          {h.leadPrefix} <strong>{h.leadStrong}</strong> {h.leadSuffix}
        </p>
        <div className="menu-cards">
          <HeroMenuCard {...h.cardReports} href="#reportes" />
          <HeroMenuCard {...h.cardScenarios} href="#escenarios" />
        </div>
        <div className="scroll-hint">
          <span>{h.scrollHint}</span>
          <span className="arrow" />
        </div>
      </div>
    </section>
  );
}
