"use client";

import { Star } from "lucide-react";
import { useApp } from "../AppProvider";

export function PerformanceView() {
  const { lang, t, currentTenant } = useApp();

  const reviews = currentTenant.employees.map((emp, idx) => ({
    ...emp,
    rating: (4.2 + ((idx * 3) % 8) * 0.1).toFixed(1),
    goalsPct: Math.min(100, 72 + ((idx * 11) % 28)),
    reviewStatus: idx % 3 === 0 ? "in_progress" : "completed",
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.performance.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.performance.subtitle}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.performance.employee}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.performance.rating}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.performance.goalsCompleted}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.performance.reviewStatus}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {reviews.map((rev) => (
                <tr key={rev.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {lang === "ar" ? rev.nameAr : rev.nameEn}
                    </p>
                    <p className="text-xs text-slate-500">
                      {lang === "ar" ? rev.roleAr : rev.roleEn}
                    </p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                      <Star className="h-4 w-4 fill-current" />
                      {rev.rating} / 5.0
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${rev.goalsPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {rev.goalsPct}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        rev.reviewStatus === "completed"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {t.performance.statuses[rev.reviewStatus]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
