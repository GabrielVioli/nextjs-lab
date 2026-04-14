import Button from "@/app/components/button/Button";

export interface PostProps {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface Response {
  posts: PostProps[];
}

export default async function PostPage() {
  const response = await fetch("https://dummyjson.com/posts");
  const data: Response = await response.json();

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Todos os posts
      </h1>

      <Button />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {post.title}
            </h2>

            <p className="text-gray-600 text-sm line-clamp-3">
              {post.body}
            </p>

            <span className="text-xs text-gray-400 mt-3 block">
              ID: {post.id}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}