"use client";

import { useI18n } from "@/lib/i18n/use-i18n";
import type { Case } from "@/lib/i18n/types";
import { AnatomyStrip } from "./anatomy-strip";
import { CompareBox } from "./compare-box";
import { CriteriaList } from "./criteria-list";
import { ImageLightbox } from "./image-lightbox";

type Props = { caseData: Case };

const LETTERS = ["A", "B", "C", "D", "E", "F", "G"] as const;

export function BugCase({ caseData }: Props) {
  const { dict } = useI18n();
  const anatomy = dict.reports.anatomy;
  const t = dict.reports.case;
  const data = caseData;
  const hasPhoneBezel = Boolean(data.imageBevel);
  return (
    <div className="bg-surface border border-edge rounded-2xl overflow-hidden">
      <AnatomyStrip letters={LETTERS} names={anatomy} />

      <div className="bg-[linear-gradient(135deg,var(--surface-2)_0%,var(--surface)_100%)] px-9 py-7 border-b border-edge flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="font-mono text-base text-text-mute">{data.id}</div>
          <div className="text-2xl font-semibold mt-1">{data.title}</div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <span className="badge-pill tag-bug">{data.tagBug}</span>
          <span className="badge-pill tag-prio">{data.tagPrio}</span>
          <span className="badge-pill tag-app">{data.tagApp}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
        <div className="p-9 lg:border-r border-edge border-b lg:border-b-0">
          <h5 className="text-sm font-semibold text-text-mute uppercase tracking-widest mb-3">{t.description}</h5>
          <p className="text-text-dim text-md leading-[1.7]">{data.desc}</p>

          <h5 className="text-sm font-semibold text-text-mute uppercase tracking-widest mb-3 mt-7">{t.stepsTitle}</h5>
          <ol className="pl-5 space-y-1.5 text-text-dim text-md leading-[1.7] list-decimal">
            {data.steps.map((step) => (
              <li key={step} className="[&::marker]:text-accent [&::marker]:font-mono [&::marker]:text-base">
                {step}
              </li>
            ))}
          </ol>

          <h5 className="text-sm font-semibold text-text-mute uppercase tracking-widest mb-3 mt-7">{t.expectedVsActual}</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
            <CompareBox variant="expected" label={t.expectedLabel}>
              {data.expected}
            </CompareBox>
            <CompareBox variant="actual" label={t.actualLabel}>
              {data.actual}
            </CompareBox>
          </div>

          <h5 className="text-sm font-semibold text-text-mute uppercase tracking-widest mb-3 mt-7">{t.criteriaTitle}</h5>
          <CriteriaList items={data.criteria} />
        </div>

        <div className="p-7 flex flex-col items-center gap-4 bg-[linear-gradient(180deg,var(--bg-2)_0%,var(--surface)_100%)]">
          {data.image ? (
            <>
              <h5 className="text-sm font-semibold text-text-mute uppercase tracking-widest self-start">{t.evidenceTitle}</h5>
              {hasPhoneBezel ? (
                <div className="relative bg-black rounded-4xl p-3 border-2 border-phone-bezel max-w-[260px] w-full">
                  <ImageLightbox
                    src={data.image}
                    alt={data.evidenceCaption}
                    thumbMaxHeight={300}
                    thumbWidth="100%"
                    thumbClassName="rounded-3xl border-0"
                  />
                  <div
                    className="absolute left-[10%] w-[80%] h-[40px] border-2 border-danger rounded-xs pointer-events-none"
                    style={{ top: "72.5%", animation: "glow 2.5s infinite" }}
                  />
                </div>
              ) : (
                <ImageLightbox
                  src={data.image}
                  alt={data.evidenceCaption}
                  thumbMaxHeight={320}
                  thumbWidth="100%"
                />
              )}
              <p className="text-base text-text-mute text-center italic">
                {data.evidenceCaption}
              </p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}