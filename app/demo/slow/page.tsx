interface Post {
  id: number;
  title: string;
  body: string;
}

export default async function SlowPage() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black mb-8">Повільна сторінка (3 сек)</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.slice(0, 6).map((post: Post) => (
          <article key={post.id} className="bg-white rounded-2xl shadow-sm border border-amber-100 p-6">
            <h2 className="text-xl font-bold mb-2 text-gray-900 line-clamp-1">{post.title}</h2>
            <p className="text-gray-600 font-medium line-clamp-3">{post.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
