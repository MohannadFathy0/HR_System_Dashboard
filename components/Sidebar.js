"use client";

import {
  LayoutDashboard,
  Users,
  Building,
  CalendarDays,
  Clock,
  Wallet,
  Briefcase,
  Award,
  FileText,
  Settings,
  Building2,
  X,
  Check,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "./AppProvider";

export function Sidebar() {
  const {
    lang,
    t,
    tenants,
    currentTenant,
    setCurrentTenantId,
    activePage,
    setActivePage,
    sidebarOpen,
    setSidebarOpen,
  } = useApp();

  const [tenantMenuOpen, setTenantMenuOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { id: "employees", label: t.nav.employees, icon: Users },
    { id: "departments", label: t.nav.departments, icon: Building },
    { id: "leaves", label: t.nav.leaves, icon: CalendarDays },
    { id: "attendance", label: t.nav.attendance, icon: Clock },
    { id: "payroll", label: t.nav.payroll, icon: Wallet },
    { id: "recruitment", label: t.nav.recruitment, icon: Briefcase },
    { id: "performance", label: t.nav.performance, icon: Award },
    { id: "documents", label: t.nav.documents, icon: FileText },
    { id: "settings", label: t.nav.settings, icon: Settings },
  ];

  const handleNav = (id) => {
    setActivePage(id);
    setSidebarOpen(false);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 start-0 z-40 flex w-68 flex-col border-e border-slate-200 bg-white transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : lang === "ar"
            ? "translate-x-full lg:translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white font-bold shadow-xs"
              style={{ backgroundColor: currentTenant.accentColor }}
            >
              HR
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
                {t.brand}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.brandSub}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Multi-Tenant Switcher */}
        <div className="relative p-4">
          <button
            onClick={() => setTenantMenuOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-start transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/60"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: currentTenant.accentColor }}
              >
                <Building2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {lang === "ar" ? currentTenant.nameAr : currentTenant.nameEn}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.topbar.plan}: {currentTenant.plan}
                </p>
              </div>
            </div>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
          </button>

          {tenantMenuOpen && (
            <div className="absolute inset-x-4 top-[4.75rem] z-50 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <p className="px-2.5 py-1.5 text-xs font-medium text-slate-400">
                {t.topbar.switchCompany}
              </p>
              {tenants.map((tenant) => (
                <button
                  key={tenant.id}
                  onClick={() => {
                    setCurrentTenantId(tenant.id);
                    setTenantMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-start text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <span className="truncate font-medium text-slate-800 dark:text-slate-100">
                    {lang === "ar" ? tenant.nameAr : tenant.nameEn}
                  </span>
                  {tenant.id === currentTenant.id && (
                    <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Plan Usage Footer */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {t.settings.seatsUsed}
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {currentTenant.employees.length} / {currentTenant.maxSeats}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    (currentTenant.employees.length / currentTenant.maxSeats) * 100
                  )}%`,
                  backgroundColor: currentTenant.accentColor,
                }}
              />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
