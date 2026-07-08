export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-3xl bg-white p-8 rounded-xl shadow-md border border-amber-100">
        <h1 className="text-4xl font-extrabold mb-6 text-gray-900 border-b-2 border-orange-500 pb-2 tracking-tight">
          Про проект BURHER
        </h1>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Ласкаво просимо до нашої технологічної крафтової бургерної! Цей веб-застосунок створено як практичний проект для демонстрації можливостей сучасного фреймворку Next.js та стилізації за допомогою Tailwind CSS.
        </p>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Наша мета — поєднати зручний та швидкий інтерфейс для користувача із високою швидкістю завантаження сторінок завдяки Server Component архітектурі та реактивним фільтрам.
        </p>
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
          <p className="font-bold text-orange-900">Розробник проекту:</p>
          <p className="text-orange-800 font-medium">Студент УжНУ: burher.viktor@student.uzhnu.edu.ua</p>
        </div>
      </div>
    </div>
  );
}