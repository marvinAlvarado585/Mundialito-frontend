import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Mundialito de Fútbol Corporativo
      </h1>
      <p className="text-gray-500 mb-8">Sistema de gestión del torneo</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
        <Link href="/equipos" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-2xl mb-2">⚽</p>
          <p className="font-medium">Equipos</p>
        </Link>
        <Link href="/jugadores" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-2xl mb-2">👥</p>
          <p className="font-medium">Jugadores</p>
        </Link>
        <Link href="/partidos" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-2xl mb-2">📋</p>
          <p className="font-medium">Partidos</p>
        </Link>
        <Link href="/torneo" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-2xl mb-2">🏆</p>
          <p className="font-medium">Torneo</p>
        </Link>
      </div>
    </div>
  );
}
