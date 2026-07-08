"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { SectionHeading } from "../section-heading";
import { Container } from "../container";
import { PrincipleCard } from "./principle-card";

export function PrinciplesSection() {
  const { dict } = useI18n();
  const p = dict.principles;
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading tag={p.tag} title={p.title} subtitle={p.subtitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {p.items.map((item) => (
            <PrincipleCard key={item.title} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
