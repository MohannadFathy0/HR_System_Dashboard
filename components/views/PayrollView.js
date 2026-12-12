"use client";

import {
  Banknote,
  CheckCircle2,
  FileText,
  Pencil,
  Printer,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "../AppProvider";

export function PayrollView() {
  const { lang, t, currentTenant, updateEmployee } = useApp();
  const [selectedMonth, setSelectedMonth] = useState("2026-12");
  const [paidMonths, setPaidMonths] = useState({ "2026-11": true });
  const [selectedSlip, setSelectedSlip] = useState(null);
  const [editingRow, setEditingRow] = useState(null);
  const [editAllowances, setEditAllowances] = useState(0);
  const [editDeductions, setEditDeductions] = useState(0);

  const isPaid = Boolean(paidMonths[`${currentTenant.id}-${selectedMonth}`] || paidMonths[selectedMonth]);

  const rows = useMemo(() => {
    return currentTenant.employees.map((emp, idx) => {
      const base = Number(emp.salary || 0);
      const allowances =
        emp.allowances !== undefined
          ? Number(emp.allowances)
          : Math.round(base * 0.15);
      const deductions =
        emp.deductions !== undefined
          ? Number(emp.deductions)
          : emp.status === "on_leave"
          ? Math.round(base * 0.05)
          : idx % 3 === 1
          ? 250
          : 0;
      const net = base + allowances - deductions;
      return {
        ...emp,
        base,
        allowances,
        deductions,
        net,
        payrollStatus: isPaid ? "paid" : "draft",
      };
    });
  }, [currentTenant.employees, isPaid]);

  const openEditModal = (row) => {
    setEditingRow(row);
    setEditAllowances(row.allowances);
    setEditDeductions(row.deductions);
  };

  const handleSaveAdjustments = (e) => {
    e.preventDefault();
    if (!editingRow) return;
    updateEmployee(editingRow.id, {
      allowances: Number(editAllowances),
      deductions: Number(editDeductions),
    });
    setEditingRow(null);
  };

  const totals = useMemo(() => {
    return rows.reduce(
      (acc, r) => ({
        base: acc.base + r.base,
        allowances: acc.allowances + r.allowances,
        deductions: acc.deductions + r.deductions,
        net: acc.net + r.net,
      }),
      { base: 0, allowances: 0, deductions: 0, net: 0 }
    );
  }, [rows]);

  const handleRunPayroll = () => {
    setPaidMonths((prev) => ({
      ...prev,
      [`${currentTenant.id}-${selectedMonth}`]: true,
    }));
  };

  const kpis = [
    {
      label: t.payroll.totalBase,
      value: `${totals.base.toLocaleString()} ${currentTenant.currency}`,
      icon: Banknote,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400",
    },
    {
      label: t.payroll.totalAllowances,
      value: `+${totals.allowances.toLocaleString()} ${currentTenant.currency}`,
      icon: TrendingUp,
      color:
        "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    {
      label: t.payroll.totalDeductions,
      value: `-${totals.deductions.toLocaleString()} ${currentTenant.currency}`,
      icon: TrendingDown,
      color: "text-rose-600 bg-rose-50 dark:bg-rose-950/50 dark:text-rose-400",
    },
    {
      label: t.payroll.netPayroll,
      value: `${totals.net.toLocaleString()} ${currentTenant.currency}`,
      icon: Wallet,
      color:
        "text-violet-600 bg-violet-50 dark:bg-violet-950/50 dark:text-violet-400",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.payroll.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.payroll.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
          >
            <option value="2026-12">
              {lang === "ar" ? "ديسمبر 2026" : "December 2026"}
            </option>
            <option value="2026-11">
              {lang === "ar" ? "نوفمبر 2026" : "November 2026"}
            </option>
          </select>

          <button
            onClick={handleRunPayroll}
            disabled={isPaid}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:bg-emerald-600 disabled:opacity-90"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isPaid ? t.payroll.payrollPaid : t.payroll.runPayroll}</span>
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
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
              <p className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Payroll Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.employee}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.baseSalary}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.allowances}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.deductions}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.netSalary}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.payroll.status}
                </th>
                <th className="px-5 py-3.5 text-end font-medium">
                  {t.payroll.payslip}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {lang === "ar" ? row.nameAr : row.nameEn}
                    </p>
                    <p className="text-xs text-slate-500">
                      {lang === "ar" ? row.departmentAr : row.departmentEn}
                    </p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                    {row.base.toLocaleString()} {currentTenant.currency}
                  </td>
                  <td className="px-5 py-3.5 text-emerald-600 dark:text-emerald-400">
                    +{row.allowances.toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-rose-600 dark:text-rose-400">
                    -{row.deductions.toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                    {row.net.toLocaleString()} {currentTenant.currency}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        row.payrollStatus === "paid"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {t.payroll.statuses[row.payrollStatus]}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-end">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => openEditModal(row)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>{t.payroll.editBtn}</span>
                      </button>
                      <button
                        onClick={() => setSelectedSlip(row)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t.payroll.viewPayslip}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Allowances & Deductions Modal */}
      {editingRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.payroll.editPayroll}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? editingRow.nameAr : editingRow.nameEn}
                </p>
              </div>
              <button
                onClick={() => setEditingRow(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdjustments} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.payroll.allowances} ({currentTenant.currency})
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={editAllowances}
                  onChange={(e) => setEditAllowances(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.payroll.deductions} ({currentTenant.currency})
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={editDeductions}
                  onChange={(e) => setEditDeductions(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRow(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {t.payroll.close}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {t.payroll.saveChanges}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payslip Preview Modal */}
      {selectedSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.payroll.payslipModalTitle}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? currentTenant.nameAr : currentTenant.nameEn} •{" "}
                  {selectedMonth}
                </p>
              </div>
              <button
                onClick={() => setSelectedSlip(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{t.payroll.employee}</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {lang === "ar" ? selectedSlip.nameAr : selectedSlip.nameEn}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t.payroll.baseSalary}</span>
                <span>
                  {selectedSlip.base.toLocaleString()} {currentTenant.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t.payroll.allowances}</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  +{selectedSlip.allowances.toLocaleString()}{" "}
                  {currentTenant.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t.payroll.deductions}</span>
                <span className="text-rose-600 dark:text-rose-400">
                  -{selectedSlip.deductions.toLocaleString()}{" "}
                  {currentTenant.currency}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold dark:border-slate-800">
                <span>{t.payroll.netSalary}</span>
                <span>
                  {selectedSlip.net.toLocaleString()} {currentTenant.currency}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{t.payroll.print}</span>
              </button>
              <button
                onClick={() => setSelectedSlip(null)}
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {t.payroll.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
