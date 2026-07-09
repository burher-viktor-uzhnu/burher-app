"use client";
import { useState } from "react";
import Link from "next/link";

const CATEGORIES = ["Бургери", "Гарніри", "Напої", "Соуси"];

interface DrinkFormProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  submitLabel?: string;
  isSubmitting: boolean;
  error: string | null;
}

export default function DrinkForm({
  initialData, onSubmit, submitLabel = "Зберегти", isSubmitting, error
}: DrinkFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    category: initialData?.category || "Бургери",
    price: initialData?.price || "",
    emoji: initialData?.emoji || "🍔",
    description: initialData?.description || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, price: Number(formData.price) });
  };

  return (
    <div className="max-w-xl mx-auto bg-white text-gray-900 p-6 rounded-2xl border border-amber-100 shadow-sm">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Назва позиції *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border p-2.5 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-orange-500" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Категорія *</label>
            <select name="category" value={formData.category} onChange={handleChange} required className="w-full border p-2.5 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-orange-500">
              {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Ціна (грн) *</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full border p-2.5 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Іконка Emoji</label>
          <input type="text" name="emoji" value={formData.emoji} onChange={handleChange} className="w-full border p-2.5 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-orange-500" />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Склад та опис</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full border p-2.5 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-orange-500" />
        </div>

        <div className="flex gap-4 pt-2">
          <button type="submit" disabled={isSubmitting} className="bg-orange-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-600 disabled:opacity-50 transition cursor-pointer flex-grow">
            {isSubmitting ? "Збереження..." : submitLabel}
          </button>
          <Link href="/dashboard/drinks" className="bg-gray-100 text-gray-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-200 transition text-center">
            Скасувати
          </Link>
        </div>
      </form>
    </div>
  );
}