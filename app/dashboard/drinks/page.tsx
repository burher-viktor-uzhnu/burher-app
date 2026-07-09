"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function DrinksDashboardPage() {
  const [items, setItems] = useState<any[]>([]);
 const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Дізнаємося роль з нативного API сесії NextAuth
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((session) => {
        if (session?.user?.role === "admin") setIsAdmin(true);
      });

    fetch("/api/drinks")
      .then((res) => res.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);
  useEffect(() => {
    fetch("/api/drinks")
      .then((res) => res.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="py-12 text-center text-gray-400 font-bold animate-pulse">Завантаження менеджеру меню...</div>;

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">
      {/* Заголовок */}
      <div className="flex justify-between items-center bg-gray-800/20 p-4 rounded-xl border border-gray-700/30">
        <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
          <span>🍔</span> Менеджер Меню
        </h1>
        <Link href="/dashboard/drinks/new" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm shadow-md shadow-orange-500/10 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5 cursor-pointer">
          <span>➕</span> Додати страву
        </Link>
      </div>

      {/* Сучасна таблиця */}
      <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl backdrop-blur-md">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-700/40 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-700/60">
              <th className="p-4 pl-6">Назва позиції</th>
              <th className="p-4">Категорія</th>
              <th className="p-4">Вартість</th>
              <th className="p-4 pr-6 text-right">Управління</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/40 text-sm text-gray-200">
            {items.map((item, idx) => (
              <tr 
                key={item._id} 
                className="hover:bg-gray-700/30 transition-all duration-200 group border-l-2 border-l-transparent hover:border-l-orange-500"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <td className="p-4 pl-6 font-bold text-white transition-colors duration-200 group-hover:text-orange-400">
                  <span className="inline-block transform group-hover:scale-125 transition-transform duration-200 mr-2">{item.emoji}</span>
                  {item.name}
                </td>
                <td className="p-4">
                  <span className="px-2.5 py-1 bg-gray-900/80 text-amber-400 rounded-lg text-xs font-bold border border-amber-500/20 shadow-sm">
                    {item.category}
                  </span>
                </td>
                <td className="p-4 font-black text-gray-100 text-base">
                  {item.price} <span className="text-xs text-orange-400 font-bold">₴</span>
                </td>
                <td className="p-4 pr-6 text-right">
                  <Link href={`/dashboard/drinks/${item._id}`} className="inline-flex items-center gap-1 text-xs bg-gray-700 hover:bg-orange-500 hover:text-white px-3.5 py-2 rounded-xl font-bold transition-all duration-200 shadow-md transform active:scale-95">
                    Деталі 
                    <span className="transform group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {items.length === 0 && (
          <div className="p-12 text-center text-gray-500 font-medium">
            Меню порожнє. Додайте першу страву за допомогою кнопки вище!
          </div>
        )}
      </div>
    </div>
  );
}