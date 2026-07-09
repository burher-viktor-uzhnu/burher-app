"use client";
import { useState } from "react";
import MenuCard from "./MenuCard";

interface MenuItem {
  id: string; // Робимо id рядком, як у drinks.ts
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  available: boolean;
}

const menuItems: MenuItem[] = [
  { id: "classic-burger", name: "Класик Бургер", description: "Соковита котлета, сир чеддер, мариновані огірки, фірмовий соус.", price: 160, emoji: "🍔", category: "Бургери", available: true },
  { id: "bbq-burger", name: "BBQ Бекон", description: "Яловичина на грилі, хрусткий бекон, цибулеві кільця, соус барбекю.", price: 195, emoji: "🥓", category: "Бургери", available: true },
  { id: "crispy-chicken", name: "Кріспі Чикен", description: "Хрустке куряче філе у паніровці, свіжий салат, майонезний соус.", price: 150, emoji: "🍗", category: "Бургери", available: true },
  { id: "double-cheese", name: "Дабл Чізбургер", description: "Дві соковиті котлети, подвійний сир чеддер, цибуля, кетчуп та гірчиця.", price: 230, emoji: "🧀", category: "Бургери", available: true },
  { id: "chili-burger", name: "Гострий Чилі Бургер", description: "Яловичина, перець халапеньо, сир, гострий соус шрирача.", price: 185, emoji: "🌶️", category: "Бургери", available: false },
  { id: "french-fries", name: "Картопля Фрі", description: "Золотиста хрустка картопля, посипана морською сіллю.", price: 65, emoji: "🍟", category: "Гарніри", available: true },
  { id: "onion-rings", name: "Цибулеві кільця", description: "Кільця цибулі у хрустячому клярі фрі.", price: 75, emoji: "🧅", category: "Гарніри", available: true },
  { id: "cola", name: "Кока-Кола", description: "Класичний освіжаючий газований напій.", price: 40, emoji: "🥤", category: "Напої", available: true },
  { id: "craft-beer", name: "Крафтове Пиво", description: "Світле нефільтроване пиво місцевої броварні.", price: 90, emoji: "🍺", category: "Напої", available: false },
];

const categories = ["Всі", ...Array.from(new Set(menuItems.map(item => item.category)))];

export default function MenuFilter() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Всі");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "Всі" || item.category === activeCategory;
    const matchesAvailability = !showAvailableOnly || item.available;
    return matchesSearch && matchesCategory && matchesAvailability;
  });

  return (
    <div>
      {/* Пошуковий рядок */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Пошук улюбленого бургера або напою..."
        className="w-full px-4 py-3 border border-amber-200 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-gray-900 font-medium"
      />

      {/* Перемикачі категорій */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-xl font-bold transition duration-200 cursor-pointer text-sm ${
              activeCategory === cat
                ? "bg-orange-500 text-white shadow-md"
                : "bg-white text-gray-700 hover:bg-amber-100 border border-amber-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Фільтр наявності */}
      <label className="flex items-center gap-2 mb-6 cursor-pointer w-fit select-none">
        <input
          type="checkbox"
          checked={showAvailableOnly}
          onChange={(e) => setShowAvailableOnly(e.target.checked)}
          className="w-4 h-4 accent-orange-500"
        />
        <span className="text-gray-800 font-medium text-sm">Тільки те, що можна з'їсти прямо зараз</span>
      </label>

      {/* Кількість */}
      <p className="text-sm font-semibold text-gray-500 mb-6">
        Знайдено смаколиків: {filteredItems.length} з {menuItems.length}
      </p>

      {/* Виведення карток */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-amber-300">
          <p className="text-4xl mb-2">🤷‍♂️</p>
          <p className="text-xl font-bold text-gray-400">Шеф такого ще не придумав. Спробуйте інший пошук!</p>
        </div>
      )}
    </div>
  );
}