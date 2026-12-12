"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../AppProvider";

export function SettingsView() {
  const { lang, t, currentTenant, updateTenantSettings } = useApp();
  const [nameAr, setNameAr] = useState(currentTenant.nameAr);
  const [nameEn, setNameEn] = useState(currentTenant.nameEn);
  const [currency, setCurrency] = useState(currentTenant.currency);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setNameAr(currentTenant.nameAr);
    setNameEn(currentTenant.nameEn);
    setCurrency(currentTenant.currency);
    setSaved(false);
  }, [currentTenant]);

  const handleSave = (e) => {
    e.preventDefault();
    updateTenantSettings({ nameAr, nameEn, currency });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.settings.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Company Profile Form */}
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.settings.companyProfile}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.settings.companyNameAr}
              </label>
              <input
                type="text"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.settings.companyNameEn}
              </label>
              <input
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.settings.subdomain}
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/60">
                <span dir="ltr">{currentTenant.subdomain}.nuzumhr.com</span>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                {t.settings.currency}
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="EGP">EGP - ج.م</option>
                <option value="SAR">SAR</option>
                <option value="AED">AED</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.settings.workDays}
            </label>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              {lang === "ar"
                ? currentTenant.workDaysAr
                : currentTenant.workDaysEn}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {t.settings.saveChanges}
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                {t.settings.saved}
              </span>
            )}
          </div>
        </form>

        {/* Subscription Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{currentTenant.plan}</span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.subscription}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {t.settings.seatsUsed}:{" "}
              <strong className="text-slate-900 dark:text-white">
                {currentTenant.employees.length} / {currentTenant.maxSeats}
              </strong>
            </p>
          </div>

          <button className="mt-6 w-full rounded-xl border border-blue-600 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-950/40">
            {t.settings.upgradePlan}
          </button>
        </div>
      </div>
    </div>
  );
}
