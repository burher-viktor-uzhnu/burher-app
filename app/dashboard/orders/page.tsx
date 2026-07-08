const orders = [
  { id: 1, customer: "Віктор Ужгород", items: "🍔 Класик Бургер, 🍟 Картопля Фрі", total: 225, status: "Виконано", date: "2026-07-09" },
  { id: 2, customer: "Олена Кріспі", items: "🍗 Кріспі Чикен, 🥤 Кока-Кола", total: 190, status: "Готується", date: "2026-07-09" },
  { id: 3, customer: "Андрій Дабл", items: "🧀 Дабл Чізбургер", total: 230, status: "Нове", date: "2026-07-08" },
];

export const metadata = {
  title: "Управління Замовленнями",
};

export default function OrdersPage() {
  return (
    <div>
      <h1 className="text-3xl font-black mb-6 text-gray-900 tracking-tight">📦 Поточні замовлення кухні</h1>
      <div className="bg-white rounded-2xl shadow-sm border border-amber-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Клієнт</th>
              <th className="px-6 py-4">Склад замовлення</th>
              <th className="px-6 py-4">Чек</th>
              <th className="px-6 py-4">Статус</th>
              <th className="px-6 py-4">Дата</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium text-sm">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-amber-50/30 transition">
                <td className="px-6 py-4 font-bold text-gray-950">{order.customer}</td>
                <td className="px-6 py-4 text-gray-600 text-xs font-semibold">{order.items}</td>
                <td className="px-6 py-4 font-bold text-orange-600">{order.total} грн</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    order.status === "Виконано" ? "bg-green-100 text-green-700" :
                    order.status === "Готується" ? "bg-yellow-100 text-yellow-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}