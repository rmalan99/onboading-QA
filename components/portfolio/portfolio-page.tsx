"use client";

import { HeroSection } from "./hero/hero-section";
import { PrinciplesSection } from "./principles/principles-section";
import { WorkflowSection } from "./workflow/workflow-section";
import { ReportsSection } from "./reports/reports-section";
import { ScenariosSection } from "./scenarios/scenarios-section";
import { Footer } from "./footer";

export function PortfolioPage() {
  return (
    <main>
      <HeroSection />
      <PrinciplesSection />
      <WorkflowSection />
      <ReportsSection />
      <ScenariosSection />
      <Footer />
    </main>
  );
}
