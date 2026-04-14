import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'contatos'
}

export default function Contatos() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Contatos
        </h1>

        <div className="flex flex-col gap-3 text-gray-600">
          <p>Email: Gabrielgvo16@gmail.com</p>
          <p>Telefone: (42) 9 8866-7187</p>
          <p>Instagram: @gabrielvioli</p>
        </div>

      </div>

    </div>
  );
}