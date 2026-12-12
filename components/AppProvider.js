"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/lib/i18n";
import { initialTenants } from "@/lib/mock-data";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState("ar");
  const [darkMode, setDarkMode] = useState(false);
  const [tenants, setTenants] = useState(initialTenants);
  const [currentTenantId, setCurrentTenantId] = useState(initialTenants[0].id);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const dir = lang === "ar" ? "rtl" : "ltr";
  const t = translations[lang];
  const currentTenant =
    tenants.find((item) => item.id === currentTenantId) || tenants[0];

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const addEmployee = (newEmployee) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId
          ? {
              ...tenant,
              employees: [
                {
                  ...newEmployee,
                  id: `emp-${Date.now()}`,
                },
                ...tenant.employees,
              ],
            }
          : tenant
      )
    );
  };

  const updateLeaveStatus = (leaveId, status) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId
          ? {
              ...tenant,
              leaves: tenant.leaves.map((lv) =>
                lv.id === leaveId ? { ...lv, status } : lv
              ),
            }
          : tenant
      )
    );
  };

  const addLeaveRequest = (newLeave) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId
          ? {
              ...tenant,
              leaves: [
                {
                  ...newLeave,
                  id: `lv-${Date.now()}`,
                  status: "pending",
                },
                ...tenant.leaves,
              ],
            }
          : tenant
      )
    );
  };

  const updateEmployee = (employeeId, updates) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId
          ? {
              ...tenant,
              employees: tenant.employees.map((emp) =>
                emp.id === employeeId ? { ...emp, ...updates } : emp
              ),
            }
          : tenant
      )
    );
  };

  const simulateCheckIn = () => {
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId
          ? {
              ...tenant,
              attendance: [
                {
                  id: `att-${Date.now()}`,
                  employeeNameAr: "أنت (مدير الموارد البشرية)",
                  employeeNameEn: "You (HR Manager)",
                  checkIn: timeStr,
                  checkOut: "--:--",
                  hours: "0h 01m",
                  status: "present",
                },
                ...tenant.attendance,
              ],
            }
          : tenant
      )
    );
  };

  const updateTenantSettings = (updates) => {
    setTenants((prev) =>
      prev.map((tenant) =>
        tenant.id === currentTenantId ? { ...tenant, ...updates } : tenant
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        dir,
        t,
        toggleLang,
        darkMode,
        toggleDarkMode,
        tenants,
        currentTenant,
        currentTenantId,
        setCurrentTenantId,
        activePage,
        setActivePage,
        sidebarOpen,
        setSidebarOpen,
        addEmployee,
        updateEmployee,
        updateLeaveStatus,
        addLeaveRequest,
        simulateCheckIn,
        updateTenantSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
