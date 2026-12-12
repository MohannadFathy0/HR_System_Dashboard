"use client";

import { Check, Plus, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../AppProvider";

export function LeavesView() {
  const { lang, t, currentTenant, updateLeaveStatus, addLeaveRequest } =
    useApp();
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const [empId, setEmpId] = useState(currentTenant.employees[0]?.id || "");
  const [type, setType] = useState("annual");
  const [from, setFrom] = useState("2026-12-20");
  const [to, setTo] = useState("2026-12-22");

  const filtered = currentTenant.leaves.filter(
    (lv) => filter === "all" || lv.status === filter
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const emp =
      currentTenant.employees.find((item) => item.id === empId) ||
      currentTenant.employees[0];
    if (!emp) return;

    const start = new Date(from);
    const end = new Date(to);
    const diffDays = Math.max(
      1,
      Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1
    );

    addLeaveRequest({
      employeeNameAr: emp.nameAr,
      employeeNameEn: emp.nameEn,
      type,
      from,
      to,
      days: diffDays,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.leaves.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.leaves.subtitle}
          </p>
        </div>

        <button
          onClick={() => {
            setEmpId(currentTenant.employees[0]?.id || "");
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>{t.leaves.newRequest}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === status
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {status === "all" ? t.leaves.all : t.leaves.statuses[status]}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.leaves.employee}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.leaves.type}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.leaves.dates}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.leaves.days}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.leaves.status}
                </th>
                <th className="px-5 py-3.5 text-end font-medium">
                  {t.leaves.actions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((lv) => (
                <tr key={lv.id}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                    {lang === "ar" ? lv.employeeNameAr : lv.employeeNameEn}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                    {t.leaves.types[lv.type]}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500">
                    {lv.from} → {lv.to}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                    {lv.days} {t.leaves.dayUnit}
                  </td>
                  <td className="px-5 py-3.5">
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
                  <td className="px-5 py-3.5 text-end">
                    {lv.status === "pending" && (
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => updateLeaveStatus(lv.id, "approved")}
                          className="rounded-lg bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => updateLeaveStatus(lv.id, "rejected")}
                          className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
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

      {/* New Leave Request Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.leaves.newRequest}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.leaves.employee}
                </label>
                <select
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                >
                  {currentTenant.employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {lang === "ar" ? emp.nameAr : emp.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.leaves.type}
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="annual">{t.leaves.types.annual}</option>
                  <option value="sick">{t.leaves.types.sick}</option>
                  <option value="emergency">{t.leaves.types.emergency}</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.leaves.fromDate}
                  </label>
                  <input
                    type="date"
                    required
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.leaves.toDate}
                  </label>
                  <input
                    type="date"
                    required
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {t.employees.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {t.leaves.submitRequest}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
