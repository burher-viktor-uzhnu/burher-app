"use client";
import { useState, useEffect, use } from "react";
import Link from "next/link";

export default function DrinkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [burger, setBurger] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/drinks/${id}`).then(res => res.json()).then(data => {
      setBurger(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="py-12 text-center font-bold text-gray-400">Завантаження позиції...</div>;
  if (!burger || burger.error) return <div className="text-center py-12 font-bold text-red-500">Позицію не знайдено</div>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center max-w-xl mx-auto mb-4">
        <Link href="/dashboard/drinks" className="text-orange-500 font-bold">&larr; Назад до списку</Link>
        <Link href={`/dashboard/drinks/${id}/edit`} className="bg-amber-500 text-gray-900 font-bold px-4 py-2 rounded-xl text-sm hover:bg-amber-600 transition">✏️ Редагувати</Link>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm max-w-xl mx-auto text-gray-900">
        <h1 className="text-3xl font-black">{burger.emoji} {burger.name}</h1>
        <p className="text-sm font-bold text-gray-400 mt-1">Категорія: {burger.category}</p>
        <p className="text-xl font-black text-orange-600 mt-2">{burger.price} грн</p>
        <p className="text-gray-600 mt-4 font-medium leading-relaxed">{burger.description || "Опис складу відсутній."}</p>
      </div>
    </div>
  );
}
