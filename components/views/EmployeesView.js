"use client";

import { Award, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../AppProvider";

export function EmployeesView() {
  const { lang, t, currentTenant, addEmployee, updateEmployee } = useApp();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState(null);
  const [promoRole, setPromoRole] = useState("");
  const [promoSalary, setPromoSalary] = useState(0);

  const selectedEmp =
    currentTenant.employees.find((e) => e.id === selectedEmpId) || null;

  const openProfile = (emp) => {
    setSelectedEmpId(emp.id);
    setPromoRole(lang === "ar" ? emp.roleAr : emp.roleEn);
    setPromoSalary(emp.salary);
  };

  const handlePromote = (e) => {
    e.preventDefault();
    if (!selectedEmp) return;
    updateEmployee(selectedEmp.id, {
      roleAr: promoRole,
      roleEn: promoRole,
      salary: Number(promoSalary),
    });
  };

  const [form, setForm] = useState({
    nameAr: "",
    nameEn: "",
    email: "",
    departmentAr: "الهندسة",
    departmentEn: "Engineering",
    roleAr: "",
    roleEn: "",
    salary: 10000,
    status: "active",
  });

  const filtered = currentTenant.employees.filter((emp) => {
    const matchesStatus =
      statusFilter === "all" || emp.status === statusFilter;
    const text =
      `${emp.nameAr} ${emp.nameEn} ${emp.roleAr} ${emp.roleEn} ${emp.email}`.toLowerCase();
    const matchesQuery = text.includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nameAr && !form.nameEn) return;
    addEmployee({
      ...form,
      nameAr: form.nameAr || form.nameEn,
      nameEn: form.nameEn || form.nameAr,
      roleAr: form.roleAr || form.roleEn || "موظف",
      roleEn: form.roleEn || form.roleAr || "Employee",
      joinDate: new Date().toISOString().slice(0, 10),
    });
    setModalOpen(false);
    setForm({
      nameAr: "",
      nameEn: "",
      email: "",
      departmentAr: "الهندسة",
      departmentEn: "Engineering",
      roleAr: "",
      roleEn: "",
      salary: 10000,
      status: "active",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.employees.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.employees.subtitle}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>{t.employees.addEmployee}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.employees.search}
            className="w-full rounded-xl border border-slate-200 bg-white py-2 ps-9 pe-4 text-sm outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
        >
          <option value="all">{t.employees.allStatuses}</option>
          <option value="active">{t.employees.statusLabels.active}</option>
          <option value="on_leave">{t.employees.statusLabels.on_leave}</option>
          <option value="probation">{t.employees.statusLabels.probation}</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.name}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.department}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.role}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.status}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.salary}
                </th>
                <th className="px-5 py-3.5 text-start font-medium">
                  {t.employees.joinDate}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    {t.employees.noResults}
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => (
                  <tr
                    key={emp.id}
                    onClick={() => openProfile(emp)}
                    className="cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {lang === "ar" ? emp.nameAr : emp.nameEn}
                      </p>
                      <p className="text-xs text-slate-500">{emp.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                      {lang === "ar" ? emp.departmentAr : emp.departmentEn}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                      {lang === "ar" ? emp.roleAr : emp.roleEn}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          emp.status === "active"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : emp.status === "on_leave"
                            ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                        }`}
                      >
                        {t.employees.statusLabels[emp.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                      {Number(emp.salary).toLocaleString()}{" "}
                      {currentTenant.currency}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500">
                      {emp.joinDate}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee Profile Drawer */}
      {selectedEmp && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col border-s border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang === "ar" ? selectedEmp.nameAr : selectedEmp.nameEn}
                </h2>
                <p className="text-xs text-slate-500">{selectedEmp.email}</p>
              </div>
              <button
                onClick={() => setSelectedEmpId(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 overflow-y-auto text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="text-slate-500">{t.employees.department}</span>
                <span className="font-semibold">
                  {lang === "ar"
                    ? selectedEmp.departmentAr
                    : selectedEmp.departmentEn}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="text-slate-500">{t.employees.role}</span>
                <span className="font-semibold">
                  {lang === "ar" ? selectedEmp.roleAr : selectedEmp.roleEn}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="text-slate-500">{t.employees.salary}</span>
                <span className="font-semibold">
                  {Number(selectedEmp.salary).toLocaleString()}{" "}
                  {currentTenant.currency}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="text-slate-500">{t.employees.joinDate}</span>
                <span className="font-mono text-xs">{selectedEmp.joinDate}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <span className="text-slate-500">{t.employees.changeStatus}</span>
                <select
                  value={selectedEmp.status}
                  onChange={(e) =>
                    updateEmployee(selectedEmp.id, { status: e.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="active">{t.employees.statusLabels.active}</option>
                  <option value="on_leave">
                    {t.employees.statusLabels.on_leave}
                  </option>
                  <option value="probation">
                    {t.employees.statusLabels.probation}
                  </option>
                </select>
              </div>

              {/* Promotion Form */}
              <form
                onSubmit={handlePromote}
                className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>{t.employees.promoteTitle}</span>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.newRole}
                  </label>
                  <input
                    type="text"
                    required
                    value={promoRole}
                    onChange={(e) => setPromoRole(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.newSalary} ({currentTenant.currency})
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={promoSalary}
                    onChange={(e) => setPromoSalary(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  {t.employees.savePromotion}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Employee Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.employees.modalTitle}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.fullNameAr}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nameAr}
                    onChange={(e) =>
                      setForm({ ...form, nameAr: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.fullNameEn}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nameEn}
                    onChange={(e) =>
                      setForm({ ...form, nameEn: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.employees.salary} ({currentTenant.currency})
                  </label>
                  <input
                    type="number"
                    required
                    value={form.salary}
                    onChange={(e) =>
                      setForm({ ...form, salary: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.employees.role}
                </label>
                <input
                  type="text"
                  required
                  value={lang === "ar" ? form.roleAr : form.roleEn}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      roleAr: e.target.value,
                      roleEn: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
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
                  {t.employees.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
