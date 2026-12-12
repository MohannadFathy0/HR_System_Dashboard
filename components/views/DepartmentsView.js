"use client";

import { Building, Users, Wallet } from "lucide-react";
import { useApp } from "../AppProvider";

export function DepartmentsView() {
  const { lang, t, currentTenant } = useApp();

  const deptMap = {};
  currentTenant.employees.forEach((emp) => {
    const key = emp.departmentEn;
    if (!deptMap[key]) {
      deptMap[key] = {
        nameAr: emp.departmentAr,
        nameEn: emp.departmentEn,
        leadAr: emp.nameAr,
        leadEn: emp.nameEn,
        count: 0,
        budget: 0,
      };
    }
    deptMap[key].count += 1;
    deptMap[key].budget += Number(emp.salary || 0);
  });

  const departments = Object.values(deptMap);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.departments.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.departments.subtitle}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <div
            key={dept.nameEn}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: currentTenant.accentColor }}
              >
                <Building className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === "ar" ? dept.nameAr : dept.nameEn}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.departments.manager}:{" "}
                  {lang === "ar" ? dept.leadAr : dept.leadEn}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <Users className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-slate-500">{t.departments.employeesCount}</p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {dept.count}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Wallet className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-slate-500">{t.departments.budget}</p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {dept.budget.toLocaleString()} {currentTenant.currency}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
