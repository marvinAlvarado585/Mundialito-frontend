import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mundialito - Torneo Corporativo",
  description: "Sistema de gestión del Mundialito de Fútbol Corporativo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between h-16">
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-xl font-bold text-green-700">
                  Mundialito
                </Link>
                <Link href="/equipos" className="text-gray-600 hover:text-green-700">
                  Equipos
                </Link>
                <Link href="/jugadores" className="text-gray-600 hover:text-green-700">
                  Jugadores
                </Link>
                <Link href="/partidos" className="text-gray-600 hover:text-green-700">
                  Partidos
                </Link>
                <Link href="/torneo" className="text-gray-600 hover:text-green-700">
                  Torneo
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
