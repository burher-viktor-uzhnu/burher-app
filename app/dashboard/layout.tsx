export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col md:flex-row">
      {/* Бокова панель адмінки (Sidebar) */}
      <aside className="w-full md:w-64 bg-gray-800 p-6 border-b md:border-b-0 md:border-r border-gray-700">
        <div className="mb-8">
          <h2 className="text-xl font-black text-amber-500 tracking-wider">🎛️ BURHER PANEL</h2>
          <p className="text-xs text-gray-400 font-medium">Панель керування закладом</p>
        </div>
        <nav className="space-y-2">
          <div className="bg-orange-500/10 text-orange-400 font-bold px-4 py-2.5 rounded-xl border border-orange-500/20">
            📊 Статистика та напої
          </div>
          <div className="text-gray-400 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-700/50 hover:text-gray-200 transition cursor-not-allowed text-sm">
            ⚙️ Налаштування (в розробці)
          </div>
        </nav>
      </aside>

      {/* Головний контент адмінки */}
      <main className="flex-grow p-6 md:p-10 bg-gray-900">
        {children}
      </main>
    </div>
  );
}