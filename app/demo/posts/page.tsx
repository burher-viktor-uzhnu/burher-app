interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Пости з JSONPlaceholder</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(0, 9).map((post: Post) => (
          <article key={post.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
            <h2 className="text-xl font-bold mb-2 text-orange-600 line-clamp-2">{post.title}</h2>
            <p className="text-gray-600 line-clamp-3 font-medium">{post.body}</p>
            <div className="mt-4 text-sm text-gray-400 font-semibold">Post #{post.id}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
