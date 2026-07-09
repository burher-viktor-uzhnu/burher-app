import { Suspense } from "react";
import { PostSkeleton } from "@/components/skeletons/PostSkeleton";
import { StatSkeleton } from "@/components/skeletons/StatSkeleton";

async function FastStats() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Замовлень сьогодні</p>
        <p className="text-3xl font-black text-orange-600">142</p>
      </div>
      <div className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Булочок випечено</p>
        <p className="text-3xl font-black text-amber-600">380</p>
      </div>
      <div className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Позитивних відгуків</p>
        <p className="text-3xl font-black text-green-600">89%</p>
      </div>
    </div>
  );
}

async function SlowPosts() {
  await new Promise((resolve) => setTimeout(resolve, 2500));
  
  const news = [
    { id: 1, title: "🚀 Запуск нового BBQ Бекон XL!", body: "Вже з цього понеділка у всіх закладах мережі з'явиться збільшена версія вашого улюбленого бургера з потрійним беконом." },
    { id: 2, title: "🌱 Оновлення Веггі-меню", body: "Ми покращили рецептуру нашого соусу для рослинних бургерів. Тепер він став ще ніжнішим та повністю веганським." }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-black text-white mb-4">📢 Останні новини закладу</h2>
      {news.map((item) => (
        <article key={item.id} className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-2 text-orange-600">{item.title}</h3>
          <p className="text-gray-700 font-medium leading-relaxed">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function StreamingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
        ⚡ Стрімінг даних <span className="text-amber-500">(Suspense)</span>
      </h1>
      <p className="text-gray-400 font-medium mb-8">Компоненти завантажуються незалежно один від одного</p>
      
      <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"><StatSkeleton /><StatSkeleton /><StatSkeleton /></div>}>
        <FastStats />
      </Suspense>

      <Suspense fallback={<div className="space-y-4"><PostSkeleton /><PostSkeleton /></div>}>
        <SlowPosts />
      </Suspense>
    </div>
  );
}