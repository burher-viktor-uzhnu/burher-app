import MenuCard from "@/components/MenuCard";

interface Burger {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  available: boolean;
}

const popularBurgers: Burger[] = [
  { id: "classic-burger", name: "Класик Бургер", description: "Соковита котлета, сир чеддер, мариновані огірки, фірмовий соус.", price: 160, emoji: "🍔", category: "Бургери", available: true },
  { id: "bbq-burger", name: "BBQ Бекон", description: "Яловичина на грилі, хрусткий бекон, цибулеві кільця, соус барбекю.", price: 195, emoji: "🥓", category: "Бургери", available: true },
  { id: "crispy-chicken", name: "Кріспі Чикен", description: "Хрустке куряче філе у паніровці, свіжий салат, майонезний соус.", price: 150, emoji: "🍗", category: "Бургери", available: true },
];

export default function Home() {
  return (
    <div>
      {/* Hero секція */}
      <section className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-20 shadow-inner">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black mb-4 drop-shadow-md tracking-tight">
            Крафтова Бургерна "BURHER"
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto font-medium">
            Найсоковитіші бургери у місті з 100% натурального м'яса та авторськими соусами. Замовляйте онлайн за лічені хвилини!
          </p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-orange-50 transition shadow-lg text-lg">
            Замовити зараз
          </button>
        </div>
      </section>

      {/* Популярні позиції */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center mb-12 text-gray-900 tracking-tight">
            🔥 Бестселери тижня
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularBurgers.map(burger => (
              <MenuCard key={burger.id} {...burger} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}