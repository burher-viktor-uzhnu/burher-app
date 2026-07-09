import { Suspense } from "react";
import { PostSkeleton, StatSkeleton } from "../../../components/skeletons/PostSkeleton";

async function FastStats() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Замовлень сьогодні</h3>
        <p className="text-3xl font-black text-orange-600">142</p>
      </div>
      <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Спечено булок</h3>
        <p className="text-3xl font-black text-amber-600">380</p>
      </div>
      <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Відгуки 5★</h3>
        <p className="text-3xl font-black text-green-600">89</p>
      </div>
    </div>
  );
}

async function SlowPosts() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
  const posts = await response.json();

  interface Post {
    id: number;
    title: string;
    body: string;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-black text-gray-900 mb-4">Повільні новини бургерної (3 сек)</h2>
      {posts.map((post: Post) => (
        <article key={post.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
          <h3 className="text-xl font-bold mb-2 text-gray-900">{post.title}</h3>
          <p className="text-gray-600 font-medium">{post.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function StreamingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black mb-4">Streaming та Стрімінг модулів</h1>
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-8 text-amber-900 font-medium text-sm">
        <p>Статистика з'явиться миттєво (0.5 сек), а блок постів довантажиться пізніше через 3 секунди.</p>
      </div>

      <Suspense fallback={
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
        </div>
      }>
        <FastStats />
      </Suspense>

      <Suspense fallback={
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded-lg w-48 animate-pulse mb-4"></div>
          <PostSkeleton />
          <PostSkeleton />
        </div>
      }>
        <SlowPosts />
      </Suspense>
    </div>
  );
}
