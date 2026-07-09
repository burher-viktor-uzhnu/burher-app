import Link from "next/link";
import { drinks } from "../../../lib/drinks";

export default async function DashboardDrinksPage() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-black">🍔 Менеджмент позицій меню</h1>
      </div>

      <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-amber-50/50">
            <tr>
              <th className="p-4 font-bold text-gray-700">Позиція</th>
              <th className="p-4 font-bold text-gray-700">Категорія</th>
              <th className="p-4 font-bold text-gray-700">Ціна</th>
              <th className="p-4 font-bold text-gray-700">Статус</th>
              <th className="p-4 font-bold text-gray-700">Дії</th>
            </tr>
          </thead>
          <tbody>
            {drinks.map((drink) => (
              <tr key={drink.id} className="border-t border-gray-100 hover:bg-amber-50/20">
                <td className="p-4 font-bold flex items-center gap-2">
                  <span>{drink.emoji}</span> {drink.name}
                </td>
                <td className="p-4 font-medium text-gray-500">{drink.category}</td>
                <td className="p-4 font-black text-orange-600">{drink.price} грн</td>
                <td className="p-4">
                  {drink.available ? (
                    <span className="px-2 py-1 text-xs font-bold rounded-md bg-green-100 text-green-700">В наявності</span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-bold rounded-md bg-red-100 text-red-700">Закінчився</span>
                  )}
                </td>
                <td className="p-4">
                  <Link href={`/dashboard/drinks/${drink.id}`} className="text-orange-500 hover:underline font-bold text-sm">
                    Редагувати
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}