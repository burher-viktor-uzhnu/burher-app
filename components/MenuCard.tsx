import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

interface MenuCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  available?: boolean;
}

export default function MenuCard({ id, name, description, price, emoji, category, available = true }: MenuCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition border border-amber-50 ${!available ? "opacity-60" : ""}`}>
      <div className="h-32 bg-amber-50 flex items-center justify-center border-b border-amber-100">
        <span className="text-5xl">{emoji}</span>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 tracking-tight">{name}</h3>
          <div className="flex items-center gap-2">
            {id && <FavoriteButton drinkId={id} />}
            {available ? (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">В наявності</span>
            ) : (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">Немає</span>
            )}
          </div>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 font-medium">{description}</p>
        <div className="flex justify-between items-center pt-2 border-t border-gray-50">
          <span className="text-orange-600 font-black text-lg">{price} грн</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-md font-bold">{category}</span>
            {id && (
              <Link href={`/menu/${id}`} className="text-xs text-amber-700 hover:text-amber-900 font-bold transition">
                Детальніше &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}