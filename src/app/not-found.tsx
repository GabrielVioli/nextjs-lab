import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
        404
      </h1>

      <p className="text-gray-600 mb-6 text-center">
        Página não encontrada
      </p>

      <Link
        href="/"
        className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
      >
        Voltar para página inicial
      </Link>

    </div>
  );
}