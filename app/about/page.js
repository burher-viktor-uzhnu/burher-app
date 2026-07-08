export default function AboutPage() {
  return (
    <div className="min-h-screen bg-amber-50 py-16 flex flex-col justify-between">
      <div className="container mx-auto px-4 max-w-3xl bg-white p-8 rounded-xl shadow-md border border-amber-100 flex-grow">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 border-b-2 border-orange-500 pb-2">
          Про проект BURHER
        </h1>
        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
          Ласкаво просимо до нашої технологічної крафтової бургерної! Цей веб-застосунок створено як практичний проект для демонстрації можливостей сучасного фреймворку Next.js та стилізації за допомогою Tailwind CSS.
        </p>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Наша мета — поєднати зручний та швидкий інтерфейс для користувача із високою швидкістю завантаження сторінок завдяки Server Component архітектурі.
        </p>
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
          <p className="font-semibold text-orange-900">Розробник проекту:</p>
          <p className="text-orange-800">Студент УжНУ: burher.viktor@student.uzhnu.edu.ua</p>
        </div>
      </div>
      
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 Віктор Бургер | Курс "Основи обробки та передачі інформації"
          </p>
        </div>
      </footer>
    </div>
  )
}