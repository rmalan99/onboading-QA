"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { SectionHeading } from "../section-heading";
import { Container } from "../container";
import { BugCase } from "./bug-case";
import { BugCarousel } from "./bug-carousel";

export function ReportsSection() {
  const { dict } = useI18n();
  const r = dict.reports;
  return (
    <section id="reportes" className="section-padding">
      <Container>
        <SectionHeading tag={r.tag} title={r.title} subtitle={r.subtitle} />
        <BugCarousel
          prevLabel={r.nav.prev}
          nextLabel={r.nav.next}
          slides={r.cases.map((c) => <BugCase key={c.id} caseData={c} />)}
        />
      </Container>
    </section>
  );
}
