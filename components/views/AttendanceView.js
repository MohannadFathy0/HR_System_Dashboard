"use client";

import { Clock } from "lucide-react";
import { useState } from "react";
import { useApp } from "../AppProvider";

export function AttendanceView() {
  const { lang, t, currentTenant, simulateCheckIn } = useApp();
  const [checkedIn, setCheckedIn] = useState(false);

  const handleCheckIn = () => {
    simulateCheckIn();
    setCheckedIn(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.attendance.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.attendance.subtitle}
          </p>
        </div>

        <button
          onClick={handleCheckIn}
          disabled={checkedIn}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-60"
        >
          <Clock className="h-4 w-4" />
          <span>
            {checkedIn ? t.attendance.checkedIn : t.attendance.checkInBtn}
          </span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.attendance.employee}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.attendance.checkIn}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.attendance.checkOut}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.attendance.hours}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.attendance.status}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentTenant.attendance.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                    {lang === "ar" ? row.employeeNameAr : row.employeeNameEn}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {row.checkIn}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {row.checkOut}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                    {row.hours}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        row.status === "present"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : row.status === "late"
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                      }`}
                    >
                      {t.attendance.statuses[row.status]}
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
