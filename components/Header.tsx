'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Головна" },
  { href: "/menu", label: "Меню" },
  { href: "/demo/posts", label: "Демо Пости" },
  { href: "/demo/streaming", label: "Стрімінг" },
  { href: "/about", label: "Про нас" },
  { href: "/contact", label: "Контакти" },
  { href: "/dashboard", label: "Адмінка" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black tracking-wider hover:text-amber-100 transition">
          🍔 BURHER
        </Link>
        <nav>
          <ul className="flex flex-wrap gap-6 font-semibold">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`transition pb-1 ${isActive ? "text-amber-200 border-b-2 border-amber-200 font-extrabold" : "hover:text-amber-100"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}