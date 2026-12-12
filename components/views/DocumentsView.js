"use client";

import { FileText } from "lucide-react";
import { useApp } from "../AppProvider";

export function DocumentsView() {
  const { lang, t, currentTenant } = useApp();
  const docs = currentTenant.documents || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.documents.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.documents.subtitle}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.documents.document}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.documents.employee}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.documents.expiryDate}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.documents.status}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {docs.map((doc) => (
                <tr key={doc.id}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-400" />
                      {lang === "ar" ? doc.titleAr : doc.titleEn}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                    {lang === "ar" ? doc.employeeAr : doc.employeeEn}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                    {doc.expiryDate}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        doc.status === "valid"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : doc.status === "expiring"
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                      }`}
                    >
                      {t.documents.statuses[doc.status]}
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
