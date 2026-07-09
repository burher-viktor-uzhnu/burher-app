import { drinks } from "@/lib/drinks";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Верхня панель */}
      <div className="flex justify-between items-center bg-gray-800 p-6 rounded-2xl border border-gray-700">
        <div>
          <h1 className="text-2xl font-black text-white">📊 Моніторинг товарів</h1>
          <p className="text-sm text-gray-400">Управління меню та актуальними позиціями закладу</p>
        </div>
        <div className="bg-amber-500 text-gray-900 font-bold px-4 py-2 rounded-xl text-sm">
          Всього позицій: {drinks.length}
        </div>
      </div>

      {/* Таблиця напоїв / бургерів */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-lg font-bold text-white">🥤 Список напоїв в базі даних (API)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-700/50 text-gray-300 text-xs font-bold uppercase tracking-wider border-b border-gray-700">
                <th className="p-4">ID</th>
                <th className="p-4">Назва напою</th>
                <th className="p-4">Категорія</th>
                <th className="p-4 text-right">Ціна</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700 text-sm text-gray-200">
              {drinks.map((drink) => (
                <tr key={drink.id} className="hover:bg-gray-700/30 transition">
                  <td className="p-4 font-mono text-gray-400">#{drink.id}</td>
                  <td className="p-4 font-bold text-white">{drink.name}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-gray-900 text-amber-400 rounded-lg text-xs font-semibold border border-amber-500/10">
                      {drink.category}
                    </span>
                  </td>
                  <td className="p-4 text-right font-bold text-orange-400">{drink.price} ₴</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}