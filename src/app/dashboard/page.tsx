import { Metadata } from "next";


export const metadata: Metadata = {
    title: "dashboard",
    openGraph: {
        title: "title",
        description: "decription",
    },
    robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
            index: true,
            follow: true
        }
    }
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Usuários</h2>
          <p className="text-2xl font-bold text-gray-800">1.240</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Vendas</h2>
          <p className="text-2xl font-bold text-gray-800">R$ 8.530</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-gray-500 text-sm">Pedidos</h2>
          <p className="text-2xl font-bold text-gray-800">320</p>
        </div>

      </div>

    </div>
  );
}