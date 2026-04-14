import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full h-16 bg-black text-white flex items-center justify-between px-6">
      
      <h1 className="text-lg font-bold">
        Estudos
      </h1>

      <nav className="flex gap-6">
        <Link href="/" className="hover:text-gray-300">
          Home
        </Link>
        <Link href="/sobre" className="hover:text-gray-300">
          Sobre
        </Link>
        <Link href="/contato" className="hover:text-gray-300">
          Contato
        </Link>
        <Link href="/posts" className="hover:text-gray-300">
          Posts
        </Link>
      </nav>

    </header>
  );
}