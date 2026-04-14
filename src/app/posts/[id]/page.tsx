import { PostProps } from "../page";

type DetailPostProps = {
  params: {
    id: string;
  };
};

export default async function DetailPost({ params }: DetailPostProps) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/posts/${id}`);
  const post: PostProps = await response.json();

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-6 space-y-4">
        <h1 className="text-sm text-gray-500">
          Detalhes do post {id}
        </h1>

        <h2 className="text-2xl font-bold text-gray-800">
          {post.title}
        </h2>

        <p className="text-gray-600 leading-relaxed">
          {post.body}
        </p>

        <div className="pt-4 border-t text-sm text-gray-500">
          User ID: {post.userId}
        </div>
      </div>
    </main>
  );
}