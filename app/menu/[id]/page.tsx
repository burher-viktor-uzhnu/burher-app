import Link from "next/link";
import { notFound } from "next/navigation";
import { getDrinkById } from "../../../lib/drinks";
import FavoriteButton from "../../../components/FavoriteButton";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const burger = getDrinkById(id);
  if (!burger) return { title: "Позицію не знайдено" };

  return {
    title: burger.name,
    description: burger.description,
  };
}

export default async function BurgerDetailsPage({ params }: Props) {
  const { id } = await params;
  const burger = getDrinkById(id);

  if (!burger) {
    notFound();
  }

  return (
    <div>
      <section className="bg-gradient-to-r from-orange-600 to-amber-700 text-white py-12 shadow-md">
        <div className="container mx-auto px-4">
          <Link href="/menu" className="text-amber-200 hover:text-white transition font-bold">
            &larr; Назад до меню бургерів
          </Link>
          <div className="mt-6 flex items-center gap-6">
            <span className="text-7xl bg-white/10 p-4 rounded-2xl border border-white/20">{burger.emoji}</span>
            <div>
              <span className="text-xs uppercase tracking-wider bg-orange-500 px-3 py-1 rounded-full font-bold">{burger.category}</span>
              
              {/* Конструкція з назвою та Клієнтським островком FavoriteButton */}
              <div className="flex items-center gap-4 mt-2">
                <h1 className="text-4xl font-black">{burger.name}</h1>
                <div className="bg-white/10 p-1.5 rounded-xl border border-white/10 flex items-center justify-center">
                  <FavoriteButton drinkId={id} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm p-8 max-w-2xl border border-amber-100">
            <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-100">
              <div>
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Вартість позиції</h3>
                <p className="text-3xl font-black text-orange-600">{burger.price} грн</p>
              </div>
              <div>
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Статус на кухні</h3>
                {burger.available ? (
                  <span className="inline-block mt-1 text-sm font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">Готові готувати</span>
                ) : (
                  <span className="inline-block mt-1 text-sm font-bold px-3 py-1 rounded-full bg-red-100 text-red-700">Інгредієнти закінчились</span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Рецептура та опис</h3>
              <p className="text-gray-700 leading-relaxed font-medium text-lg">{burger.description}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}