export type Locale = "en" | "es";

export type Dot = "count" | "state" | "edge" | "sync" | "multi" | "err";

export type Case = {
  id: string;
  title: string;
  tagBug: string;
  tagPrio: string;
  tagApp: string;
  desc: string;
  steps: readonly string[];
  expected: string;
  actual: string;
  criteria: readonly string[];
  evidenceCaption: string;
  image: string;
  imageBevel?: boolean;
};

export type ScenarioGroup = { dot: Dot; name: string; count: string; desc: string; cps: string };
export type ScenarioRow = { id: string; scenario: string; case: string; data: string; expect: string; cat: Dot };

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { switchLanguage: string; switchLanguageShort: string };
  hero: {
    badge: string;
    titlePre: string;
    titleAccent: string;
    titlePost: string;
    leadPrefix: string;
    leadStrong: string;
    leadSuffix: string;
    scrollHint: string;
    cardReports: { count: string; icon: string; title: string; desc: string; cta: string };
    cardScenarios: { count: string; icon: string; title: string; desc: string; cta: string };
  };
  principles: {
    tag: string;
    title: string;
    subtitle: string;
    items: readonly { icon: string; title: string; desc: string }[];
  };
  workflow: {
    tag: string;
    title: string;
    subtitle: string;
    steps: readonly { num: string; title: string; desc: string }[];
  };
  reports: {
    tag: string;
    title: string;
    subtitle: string;
    anatomy: readonly string[];
    cases: readonly Case[];
    nav: { prev: string; next: string };
    case: {
      description: string;
      stepsTitle: string;
      expectedVsActual: string;
      expectedLabel: string;
      actualLabel: string;
      criteriaTitle: string;
      evidenceTitle: string;
    };
  };
  scenarios: {
    tag: string;
    title: string;
    subtitle: string;
    appBadge: string;
    bannerBadge: string;
    requestTitle: string;
    requestLead: string;
    requirements: readonly string[];
    image: string;
    mapTitle: string;
    mapMeta: string;
    groups: readonly ScenarioGroup[];
    table: {
      title: string;
      headers: readonly string[];
      rows: readonly ScenarioRow[];
      metaTotal: string;
      metaHappy: string;
      metaPending: string;
    };
  };
  footer: { name: string; sub: string };
};
