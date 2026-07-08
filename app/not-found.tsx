import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-amber-50">
      <div className="text-center p-8 bg-white rounded-2xl shadow-md border border-amber-100 max-w-sm">
        <p className="text-7xl mb-4">👑</p>
        <h1 className="text-6xl font-black text-orange-600 mb-2">404</h1>
        <p className="text-xl font-bold text-gray-950 mb-2">Сторінку не знайдено!</p>
        <p className="text-gray-500 mb-6 text-sm">Здається, цієї адреси не існує або її перенесли.</p>
        <Link
          href="/"
          className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition block shadow-md text-center"
        >
          Повернутися на Головну
        </Link>
      </div>
    </div>
  );
}