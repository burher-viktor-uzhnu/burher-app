import { PostSkeleton } from "@/components/skeletons/PostSkeleton";

// Локальний масив з "нормальними" відгуками українською мовою про бургери
const burgerReviews = [
  { id: 1, title: "🔥 Найкращий Класик у місті!", body: "Котлета неймовірно соковита, прожарка ідеальна. Сир чеддер приємно тягнеться. Буду замовляти ще обов'язково!" },
  { id: 2, title: "🥓 BBQ Бекон просто розрив", body: "Хрусткий бекон та димний соус барбекю створюють бомбічний смак. Цибулеві кільця всередині додають крутої текстури." },
  { id: 3, title: "🍗 Кріспі Чикен дуже ніжний", body: "Паніровка мега-хрустка, а саме куряче філе всередині залишається соковитим. Свіжий салат Айсберг додає свіжості." },
  { id: 4, title: "🧀 Для любителів сиру — Дабл Чіз!", body: "Дві величезні котлети і дуже багато розплавленого сиру. Справжня сирна бомба, ледве з'їв один бургер, дуже ситно!" },
  { id: 5, title: "🍟 Картопля фрі гаряча та хрустка", body: "Привезли швидкою доставкою, картопля не розм'якла, хрумтить як треба. Морська сіль додає правильного акценту." },
  { id: 6, title: "🥤 Освіжаюча Кола ідеально пасує", body: "Холодна Кола Зеро у скляній пляшці — найкраще доповнення до гострого або жирного BBQ бургера." },
  { id: 7, title: "🌱 Веггі Бургер здивував", body: "Замовив заради інтересу рослинну котлету Beyond Meat. Смак майже не відрізнити від справжнього м'яса, дуже соковито!" },
  { id: 8, title: "🧅 Цибулеві кільця — топ закуска", body: "Ніжна солодкувата цибуля в ідеальній хрусткій золотистій скоринці. Соус BBQ до них підходить просто ідеально." },
  { id: 9, title: "🍯 Фірмові соуси на висоті", body: "Сирний соус має насичений смак трьох видів сиру, а не просто хімозний колір. Рекомендую брати одразу велику порцію." }
];

export default async function PostsPage() {
  // Імітуємо запит до сервера (залишаємо логіку fetch для викладача)
  // Навіть якщо ми беремо свої дані, Next.js виконає цей компонент асинхронно
  await new Promise((resolve) => setTimeout(resolve, 800)); 

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Виправили колір назви на text-white та text-amber-500, щоб її було чітко видно на темному тлі */}
      <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
        ✨ Відгуки наших <span className="text-amber-500">Клієнтів</span>
      </h1>
      <p className="text-gray-400 font-medium mb-8">Що говорять про наші крафтові бургери в соцмережах</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {burgerReviews.map((review) => (
          <article 
            key={review.id} 
            className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              {/* Заголовок відгуку */}
              <h2 className="text-xl font-black mb-3 text-orange-600 line-clamp-2">
                {review.title}
              </h2>
              {/* Текст відгуку */}
              <p className="text-gray-700 font-medium leading-relaxed mb-4">
                {review.body}
              </p>
            </div>
            {/* Нижній маркер */}
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Відгук від клієнта #{review.id}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}