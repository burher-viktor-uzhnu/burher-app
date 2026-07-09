import Link from "next/link";

export default async function DashboardPage() {
  // Штучна затримка для демонстрації скелетону
  await new Promise(resolve => setTimeout(resolve, 1000));

  return (
    <div>
      <h1 className="text-3xl font-black mb-6">📊 Огляд адмін-панелі</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm">
          <h3 className="text-gray-400 text-xs font-bold uppercase">Всього бургерів</h3>
          <p className="text-3xl font-black mt-2 text-orange-600">5 позицій</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm">
          <h3 className="text-gray-400 text-xs font-bold uppercase">Активні замовлення</h3>
          <p className="text-3xl font-black mt-2 text-amber-600">12 шт</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm">
          <h3 className="text-gray-400 text-xs font-bold uppercase">Виручка за зміну</h3>
          <p className="text-3xl font-black mt-2 text-green-600">8,450 грн</p>
        </div>
      </div>
    </div>
  );
}