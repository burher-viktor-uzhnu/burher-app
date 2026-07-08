import Link from "next/link";
import { notFound } from "next/navigation";
import { getDrinkById } from "../../../../lib/drinks";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DashboardDrinkDetailPage({ params }: Props) {
  const { id } = await params;
  const drink = getDrinkById(id);

  if (!drink) {
    notFound();
  }

  return (
    <div>
      <Link href="/dashboard/drinks" className="text-orange-500 hover:underline font-bold mb-4 inline-block text-sm">
        &larr; Назад до переліку меню
      </Link>

      <div className="bg-white rounded-2xl shadow-sm p-8 border border-amber-100">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <span className="text-5xl bg-amber-50 p-3 rounded-xl">{drink.emoji}</span>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">{drink.name}</h1>
          </div>
          <div className="flex gap-2">
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-200 transition text-sm">
              Редагувати
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-red-600 transition text-sm">
              Видалити
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-medium">
          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Категорія</h3>
            <p className="text-lg text-gray-950 font-bold">{drink.category}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Ціна продажу</h3>
            <p className="text-lg text-orange-600 font-black">{drink.price} грн</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Наявність на складі</h3>
            {drink.available ? (
              <span className="text-green-600 font-bold block mt-1">Доступно для замовлень</span>
            ) : (
              <span className="text-red-600 font-bold block mt-1">Немає заготовок</span>
            )}
          </div>
        </div>

        <div className="mt-6 bg-gray-50 p-4 rounded-xl font-medium">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Опис для клієнтів</h3>
          <p className="text-gray-700 leading-relaxed">{drink.description}</p>
        </div>
      </div>
    </div>
  );
}