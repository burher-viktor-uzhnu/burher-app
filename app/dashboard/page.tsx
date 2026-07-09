import StatsCard from "../../components/StatsCard";
import { getDrinkStats } from "../../lib/helpers";

export const metadata = { title: "Панель управління | Бургери" };

export default function DashboardPage() {
  const stats = getDrinkStats();

  return (
    <div>
      <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-6">Огляд аналітики</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Позицій у меню" value={stats.total} color="amber" />
        <StatsCard title="Готові до замовлення" value={stats.available} color="green" />
        <StatsCard title="Середній чек позиції" value={`${stats.avgPrice} грн`} color="blue" />
      </div>
    </div>
  );
}