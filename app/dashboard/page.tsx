import Link from "next/link";
import fs from 'fs';
import path from 'path';

export default function DashboardPage() {
  const filePath = path.join(process.cwd(), 'lib', 'local_database.json');
  let total = 0;
  let avgPrice = 0;
  let categoriesCount = 0;

  if (fs.existsSync(filePath)) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    total = data.length;
    categoriesCount = [...new Set(data.map((d: any) => d.category))].length;
    avgPrice = total > 0 ? Math.round(data.reduce((sum: number, d: any) => sum + d.price, 0) / total) : 0;
  }

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Верхня панель з градієнтним бордером */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-700/60 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-orange-500/20">
        <div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">📊 Панель Керування</h1>
          <p className="text-sm text-gray-400 mt-1">Автономний менеджер меню вашого закладу</p>
        </div>
        <Link href="/dashboard/drinks" className="mt-4 sm:mt-0 group bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm flex items-center gap-2 cursor-pointer">
          📂 Відкрити Менеджер Меню
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
        </Link>
      </div>

      {/* Картки статистики з ефектом підсвічування при наведенні */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 hover:border-gray-600 hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Всього страв</p>
          <p className="text-4xl font-black text-white mt-2 group-hover:text-orange-400 transition-colors duration-300">{total}</p>
          <div className="h-1 w-0 bg-orange-500 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
        </div>
        
        <div className="group bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 hover:border-gray-600 hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Середня ціна меню</p>
          <p className="text-4xl font-black text-amber-400 mt-2">{avgPrice} <span className="text-xl font-medium text-gray-400">₴</span></p>
          <div className="h-1 w-0 bg-amber-400 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
        </div>

        <div className="group bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 hover:border-gray-600 hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Унікальних категорій</p>
          <p className="text-4xl font-black text-orange-400 mt-2">{categoriesCount}</p>
          <div className="h-1 w-0 bg-orange-400 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
        </div>
      </div>

      {/* Красивий статус бази */}
      <div className="bg-gray-800/30 p-4 rounded-xl border border-green-500/20 inline-flex items-center gap-3 shadow-inner animate-pulse">
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <p className="text-green-400 font-bold text-sm tracking-wide">
          Автономний режим системи активовано успішно
        </p>
      </div>
    </div>
  );
}