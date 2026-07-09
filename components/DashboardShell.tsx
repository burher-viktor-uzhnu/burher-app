"use client";
import { useState, ReactNode } from "react";
import DashboardNav from "./DashboardNav";
import SidebarToggle from "./SidebarToggle";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-[calc(100vh-130px)]">
      <aside className={`bg-gray-900 text-white transition-all duration-300 flex flex-col ${sidebarOpen ? "w-64 p-6" : "w-20 p-3 items-center"}`}>
        <SidebarToggle isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        {sidebarOpen ? (
          <>
            <h2 className="text-xl font-black mb-6 tracking-tight text-amber-500">Панель адміна</h2>
            <DashboardNav />
          </>
        ) : (
          <span className="text-xl">🛠️</span>
        )}
      </aside>
      <div className="flex-1 bg-gray-50 p-8">
        {children}
      </div>
    </div>
  );
}