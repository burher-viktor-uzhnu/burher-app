interface MenuCardProps {
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  available?: boolean;
}

export default function MenuCard({ name, description, price, emoji, category, available = true }: MenuCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition border border-amber-100 flex flex-col justify-between ${!available ? 'opacity-50' : ''}`}>
      <div>
        <div className="h-32 bg-amber-100 flex items-center justify-center border-b border-amber-50">
          <span className="text-5xl transform hover:scale-110 transition duration-300">{emoji}</span>
        </div>
        <div className="p-5">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="text-xl font-bold text-gray-950">{name}</h3>
            {available ? (
              <span className="text-xs font-semibold px-2 py-1 rounded bg-green-100 text-green-700 shrink-0">
                В наявності
              </span>
            ) : (
              <span className="text-xs font-semibold px-2 py-1 rounded bg-red-100 text-red-700 shrink-0">
                З'їли
              </span>
            )}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      
      <div className="p-5 pt-0 flex justify-between items-center border-t border-gray-50 mt-4">
        <span className="text-orange-600 font-extrabold text-xl">{price} грн</span>
        <span className="text-xs font-medium text-amber-800 bg-amber-100 px-2 py-1 rounded">{category}</span>
      </div>
    </div>
  );
}