"use client";

import { useApp } from "@/components/AppProvider";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { DashboardView } from "@/components/views/DashboardView";
import { EmployeesView } from "@/components/views/EmployeesView";
import { DepartmentsView } from "@/components/views/DepartmentsView";
import { LeavesView } from "@/components/views/LeavesView";
import { AttendanceView } from "@/components/views/AttendanceView";
import { PayrollView } from "@/components/views/PayrollView";
import { RecruitmentView } from "@/components/views/RecruitmentView";
import { PerformanceView } from "@/components/views/PerformanceView";
import { DocumentsView } from "@/components/views/DocumentsView";
import { SettingsView } from "@/components/views/SettingsView";

export default function HomePage() {
  const { activePage } = useApp();

  const renderView = () => {
    switch (activePage) {
      case "employees":
        return <EmployeesView />;
      case "departments":
        return <DepartmentsView />;
      case "leaves":
        return <LeavesView />;
      case "attendance":
        return <AttendanceView />;
      case "payroll":
        return <PayrollView />;
      case "recruitment":
        return <RecruitmentView />;
      case "performance":
        return <PerformanceView />;
      case "documents":
        return <DocumentsView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderView()}</main>
      </div>
    </div>
  );
}
