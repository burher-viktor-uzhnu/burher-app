import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black tracking-wider hover:text-amber-100 transition">
          🍔 BURHER
        </Link>
        <nav>
          <ul className="flex gap-6 font-semibold">
            <li>
              <Link href="/" className="hover:text-amber-100 transition">
                Головна
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-amber-100 transition">
                Меню бургеров
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-100 transition">
                Про нас
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}