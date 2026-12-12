"use client";

import {
  Users,
  UserCheck,
  CalendarClock,
  Wallet,
  Check,
  X,
} from "lucide-react";
import { useApp } from "../AppProvider";

export function DashboardView() {
  const { lang, t, currentTenant, updateLeaveStatus, setActivePage } = useApp();

  const totalEmployees = currentTenant.employees.length;
  const presentToday = currentTenant.attendance.filter(
    (a) => a.status === "present" || a.status === "late"
  ).length;
  const pendingLeaves = currentTenant.leaves.filter(
    (l) => l.status === "pending"
  ).length;
  const totalPayroll = currentTenant.employees.reduce(
    (sum, emp) => sum + Number(emp.salary || 0),
    0
  );

  // Department counts
  const deptMap = {};
  currentTenant.employees.forEach((emp) => {
    const key = lang === "ar" ? emp.departmentAr : emp.departmentEn;
    deptMap[key] = (deptMap[key] || 0) + 1;
  });
  const departments = Object.entries(deptMap);

  const kpis = [
    {
      label: t.dashboard.totalEmployees,
      value: totalEmployees,
      icon: Users,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400",
    },
    {
      label: t.dashboard.presentToday,
      value: `${presentToday} / ${totalEmployees}`,
      icon: UserCheck,
      color:
        "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    {
      label: t.dashboard.pendingLeaves,
      value: pendingLeaves,
      icon: CalendarClock,
      color:
        "text-amber-600 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400",
    },
    {
      label: t.dashboard.monthlyPayroll,
      value: `${totalPayroll.toLocaleString()} ${currentTenant.currency}`,
      icon: Wallet,
      color:
        "text-violet-600 bg-violet-50 dark:bg-violet-950/50 dark:text-violet-400",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.dashboard.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.dashboard.subtitle}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </p>
                <div className={`rounded-xl p-2 ${kpi.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly Attendance Bar Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.attendanceTrend}
          </h2>
          <div className="mt-6 flex h-48 items-end justify-between gap-3 px-2">
            {currentTenant.weeklyAttendance.map((pct, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {pct}%
                </span>
                <div className="flex h-36 w-full max-w-12 items-end rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  <div
                    className="w-full rounded-lg transition-all duration-500"
                    style={{
                      height: `${pct}%`,
                      backgroundColor: currentTenant.accentColor,
                    }}
                  />
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t.dashboard.days[idx]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.departmentDist}
          </h2>
          <div className="mt-5 space-y-4">
            {departments.map(([dept, count]) => {
              const pct = Math.round((count / totalEmployees) * 100);
              return (
                <div key={dept}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {dept}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {count} {t.dashboard.employeesCount} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: currentTenant.accentColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Leave Requests */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.recentLeaves}
          </h2>
          <button
            onClick={() => setActivePage("leaves")}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {t.dashboard.viewAll}
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="pb-3 text-start font-medium">{t.leaves.employee}</th>
                <th className="pb-3 text-start font-medium">{t.leaves.type}</th>
                <th className="pb-3 text-start font-medium">{t.leaves.dates}</th>
                <th className="pb-3 text-start font-medium">{t.leaves.status}</th>
                <th className="pb-3 text-end font-medium">{t.leaves.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {currentTenant.leaves.slice(0, 4).map((lv) => (
                <tr key={lv.id}>
                  <td className="py-3 font-medium text-slate-900 dark:text-white">
                    {lang === "ar" ? lv.employeeNameAr : lv.employeeNameEn}
                  </td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">
                    {t.leaves.types[lv.type]}
                  </td>
                  <td className="py-3 text-xs text-slate-500 dark:text-slate-400">
                    {lv.from} → {lv.to} ({lv.days} {t.leaves.dayUnit})
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        lv.status === "approved"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : lv.status === "rejected"
                          ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {t.leaves.statuses[lv.status]}
                    </span>
                  </td>
                  <td className="py-3 text-end">
                    {lv.status === "pending" && (
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => updateLeaveStatus(lv.id, "approved")}
                          className="rounded-lg bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
                          title={t.dashboard.approve}
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => updateLeaveStatus(lv.id, "rejected")}
                          className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
                          title={t.dashboard.reject}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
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
