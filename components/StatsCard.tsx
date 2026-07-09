const colorClasses: Record<string, string> = {
  amber: "text-amber-700",
  green: "text-green-600",
  blue: "text-blue-600",
  red: "text-red-600",
};

interface StatsCardProps {
  title: string;
  value: string | number;
  color?: string;
}

export default function StatsCard({ title, value, color = "amber" }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 font-medium">
      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">{title}</h3>
      <p className={`text-4xl font-black mt-2 ${colorClasses[color] || colorClasses.amber}`}>
        {value}
      </p>
    </div>
  );
}
