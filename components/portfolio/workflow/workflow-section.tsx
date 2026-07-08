"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { SectionHeading } from "../section-heading";
import { Container } from "../container";
import { WorkflowStep } from "./workflow-step";

export function WorkflowSection() {
  const { dict } = useI18n();
  const w = dict.workflow;
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading tag={w.tag} title={w.title} subtitle={w.subtitle} />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-10">
          {w.steps.map((step, i) => (
            <WorkflowStep
              key={step.num}
              {...step}
              arrow={i === w.steps.length - 1 ? "none" : "right"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
