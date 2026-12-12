"use client";

import { ArrowRight, Briefcase } from "lucide-react";
import { useState } from "react";
import { useApp } from "../AppProvider";

const STAGE_ORDER = ["applied", "interview", "offer", "hired"];

export function RecruitmentView() {
  const { lang, t, currentTenant } = useApp();
  const [stageOverrides, setStageOverrides] = useState({});

  const candidates = (currentTenant.candidates || []).map((c) => ({
    ...c,
    stage: stageOverrides[c.id] || c.stage,
  }));

  const advanceStage = (cand) => {
    const idx = STAGE_ORDER.indexOf(cand.stage);
    if (idx < STAGE_ORDER.length - 1) {
      setStageOverrides((prev) => ({
        ...prev,
        [cand.id]: STAGE_ORDER[idx + 1],
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.recruitment.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.recruitment.subtitle}
        </p>
      </div>

      {/* Kanban Pipeline */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STAGE_ORDER.map((stage) => {
          const items = candidates.filter((c) => c.stage === stage);
          return (
            <div
              key={stage}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {t.recruitment.stages[stage]}
                </h2>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {items.length}
                </span>
              </div>

              <div className="space-y-3">
                {items.map((cand) => (
                  <div
                    key={cand.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {lang === "ar" ? cand.nameAr : cand.nameEn}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{lang === "ar" ? cand.roleAr : cand.roleEn}</span>
                    </p>
                    {stage !== "hired" && (
                      <button
                        onClick={() => advanceStage(cand)}
                        className="mt-3 inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        <span>{t.recruitment.advanceStage}</span>
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
