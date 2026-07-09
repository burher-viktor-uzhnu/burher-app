"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const result = await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Невірний email або пароль");
      setIsLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto mt-12 animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-gray-800/60 border border-gray-700/50 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
        <h1 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">З поверненням! 🍔</h1>
        <p className="text-gray-400 text-sm text-center mb-6">Увійдіть, щоб керувати бургерним меню</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-4 text-sm font-semibold animate-pulse">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email адреса</label>
            <input
              type="email"
              required
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors duration-200"
              placeholder="chef@burger.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Пароль</label>
            <input
              type="password"
              required
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors duration-200"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:scale-[1.02] active:scale-[0.98] transition-all text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-500/20 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? "Перевірка даних..." : "Увійти в кабінет"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-400">
          Ще немає акаунту?{" "}
          <Link href="/auth/register" className="text-orange-400 hover:underline font-bold transition-all">Зареєструватися</Link>
        </p>
      </div>
    </div>
  );
}