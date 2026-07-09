import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/next/link";
import DashboardNavClient from "@/components/DashboardNavClient"; 

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session: any = await getServerSession(authOptions);
  const isAdmin = session?.user?.role === "admin";

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-gray-800/50 p-6 border-b md:border-b-0 md:border-r border-gray-700/50 backdrop-blur-md">
        <div className="mb-8">
          <h2 className="text-xl font-black text-orange-500 tracking-wider">🎛️ BURGER PANEL</h2>
          <p className="text-xs text-gray-400 font-medium">Роль сесії: <span className="text-amber-400 uppercase font-bold">{session?.user?.role || "Гість"}</span></p>
        </div>
        
        <nav className="space-y-2">
          <Link href="/dashboard" className="block text-gray-200 font-bold px-4 py-2.5 rounded-xl hover:bg-gray-700/50 transition">📊 Головна статистика</Link>
          <Link href="/dashboard/drinks" className="block text-gray-200 font-bold px-4 py-2.5 rounded-xl hover:bg-gray-700/50 transition">🍔 Менеджер Меню</Link>
          
          {/* Умовний рендеринг: посилання на персонал бачить тільки адмін */}
          {isAdmin && (
            <Link href="/dashboard/users" className="block text-red-400 font-black px-4 py-2.5 rounded-xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition animate-[fadeIn_0.3s_ease-out]">
              👥 Персонал закладу
            </Link>
          )}
        </nav>
      </aside>

      <main className="flex-grow p-6 md:p-10 bg-gray-900">
        {children}
      </main>
    </div>
  );
}