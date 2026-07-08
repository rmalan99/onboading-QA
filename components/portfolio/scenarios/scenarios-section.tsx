"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import { SectionHeading } from "../section-heading";
import { Container } from "../container";
import { BannerFeature } from "./banner-feature";
import { ScenarioMap } from "./scenario-map";
import { ScenariosTable } from "./scenarios-table";

export function ScenariosSection() {
  const { dict } = useI18n();
  const s = dict.scenarios;
  return (
    <section id="escenarios" className="section-padding">
      <Container>
        <SectionHeading tag={s.tag} title={s.title} subtitle={s.subtitle} />
        <BannerFeature
          appBadge={s.appBadge}
          bannerBadge={s.bannerBadge}
          image={s.image}
          requestTitle={s.requestTitle}
          requestLead={s.requestLead}
          requirements={s.requirements}
        />
        {/* <ScenarioMap title={s.mapTitle} meta={s.mapMeta} groups={s.groups} /> */}
        <ScenariosTable
          title={s.table.title}
          headers={s.table.headers}
          rows={s.table.rows}
          metaHappy={s.table.metaHappy}
          metaPending={s.table.metaPending}
        />
      </Container>
    </section>
  );
}
