import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Home - hello world',
  description: 'description'
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      
      <div className="text-center max-w-xl">
        
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          Hello World
        </h1>

        <p className="text-gray-600 mb-6">
          Bem-vinda ao seu projeto. Começa simples, mas pode crescer bastante.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/dashboard"
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
          >
            Ir para Dashboard
          </a>

          <a
            href="/contatos"
            className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Contatos
          </a>
        </div>

      </div>

    </div>
  );
}