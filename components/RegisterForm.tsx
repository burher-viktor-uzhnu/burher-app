"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Паролі не збігаються");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Помилка реєстрації");
        setIsLoading(false);
        return;
      }

      // Автоматичний логін після створення
      await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        callbackUrl: "/dashboard",
      });
    } catch {
      setError("Щось пішло не так");
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-gray-800/60 border border-gray-700/50 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
        <h1 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Реєстрація 📝</h1>
        <p className="text-gray-400 text-sm text-center mb-6">Створіть профіль шеф-кухаря закладу</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-4 text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Ваше ім'я</label>
            <input
              type="text"
              required
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="Віктор"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Email</label>
            <input
              type="email"
              required
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="chef@burger.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Пароль (від 6 знаків)</label>
            <input
              type="password"
              required
              minLength={6}
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Підтвердіть пароль</label>
            <input
              type="password"
              required
              className="w-full bg-gray-900/80 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:scale-[1.02] active:scale-[0.98] transition-all text-white font-bold py-3 rounded-xl shadow-lg cursor-pointer disabled:opacity-50"
          >
            {isLoading ? "Створення акаунту..." : "Зареєструватися"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-400">
          Вже маєте профіль?{" "}
          <Link href="/auth/login" className="text-orange-400 hover:underline font-bold transition-all">Увійти</Link>
        </p>
      </div>
    </div>
  );
}