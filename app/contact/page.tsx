'use client'; // <-- ЦЕЙ РЯДОК ВСЕ ВИПРАВЛЯЄ!

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
        📞 Наші <span className="text-amber-500">Контакти</span>
      </h1>
      <p className="text-gray-400 font-medium mb-8">
        Зв'яжіться з нами для замовлень, відгуків або співпраці
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Картка з інформацією */}
        <div className="bg-white rounded-2xl border border-amber-100 p-8 shadow-sm space-y-6">
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">📍 Адреса закладів</h3>
            <p className="text-gray-800 font-bold text-lg">вул. Хрещатик, 12, Київ</p>
            <p className="text-gray-500 font-medium text-sm">Головний ресторан та доставка</p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">📞 Телефон гарячої лінії</h3>
            <p className="text-gray-800 font-black text-2xl text-orange-600">0 800 500 600</p>
            <p className="text-gray-500 font-medium text-sm">Дзвінки безкоштовні (09:00 - 23:00)</p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">✉️ Електронна пошта</h3>
            <p className="text-gray-800 font-bold hover:text-orange-500 transition">info@burher-craft.com</p>
          </div>
        </div>

        {/* Швидка форма зворотного зв'язку */}
        <div className="bg-white rounded-2xl border border-amber-100 p-8 shadow-sm">
          <h2 className="text-xl font-black text-gray-900 mb-4">Напишіть нам</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Ваше ім'я</label>
              <input type="text" className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-orange-500 text-black font-medium" placeholder="Іван" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Повідомлення</label>
              <textarea rows={3} className="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-orange-500 text-black font-medium" placeholder="Ваш відгук або запитання..."></textarea>
            </div>
            <button className="bg-orange-500 text-white font-bold w-full py-3 rounded-xl hover:bg-orange-600 transition cursor-pointer">
              Надіслати
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}