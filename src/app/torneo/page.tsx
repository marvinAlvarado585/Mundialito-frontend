"use client";
import { useEffect, useState } from "react";
import { torneoApi } from "@/lib/api";

interface Posicion {
  equipoId: number;
  nombre: string;
  nombreCorto: string;
  grupo: string;
  partidosJugados: number;
  victorias: number;
  empates: number;
  derrotas: number;
  golesFavor: number;
  golesContra: number;
  diferenciaGoles: number;
  puntos: number;
}

interface Goleador {
  jugadorId: number;
  nombres: string;
  apellidos: string;
  numero: number;
  posicion: string;
  equipoId: number;
  equipo: string;
  totalGoles: number;
  penales: number;
}

export default function TorneoPage() {
  const [posiciones, setPosiciones] = useState<Posicion[]>([]);
  const [goleadores, setGoleadores] = useState<Goleador[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"posiciones" | "goleadores">("posiciones");

  useEffect(() => {
    const cargar = async () => {
      setLoading(true);
      try {
        const [posRes, golRes] = await Promise.all([
          torneoApi.posiciones(),
          torneoApi.goleadores({ pageNumber: 1, pageSize: 20 }),
        ]);
        setPosiciones(posRes.data);
        setGoleadores(golRes.data.data);
      } catch (err: any) {
        setError(err.response?.data?.error || "Error al cargar datos del torneo");
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  if (loading) return <p className="text-gray-500">Cargando...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Torneo</h1>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setTab("posiciones")}
          className={`px-4 py-2 rounded ${tab === "posiciones" ? "bg-green-600 text-white" : "bg-white border"}`}>
          Tabla de Posiciones
        </button>
        <button onClick={() => setTab("goleadores")}
          className={`px-4 py-2 rounded ${tab === "goleadores" ? "bg-green-600 text-white" : "bg-white border"}`}>
          Goleadores
        </button>
      </div>

      {tab === "posiciones" ? (
        <table className="w-full bg-white shadow rounded overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3">#</th>
              <th className="text-left px-4 py-3">Equipo</th>
              <th className="text-center px-4 py-3">PJ</th>
              <th className="text-center px-4 py-3">V</th>
              <th className="text-center px-4 py-3">E</th>
              <th className="text-center px-4 py-3">D</th>
              <th className="text-center px-4 py-3">GF</th>
              <th className="text-center px-4 py-3">GC</th>
              <th className="text-center px-4 py-3">DG</th>
              <th className="text-center px-4 py-3 font-bold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {posiciones.map((pos, idx) => (
              <tr key={pos.equipoId} className={`border-t hover:bg-gray-50 ${idx < 2 ? "bg-green-50" : ""}`}>
                <td className="px-4 py-3 font-medium">{idx + 1}</td>
                <td className="px-4 py-3 font-medium">{pos.nombre}</td>
                <td className="px-4 py-3 text-center">{pos.partidosJugados}</td>
                <td className="px-4 py-3 text-center">{pos.victorias}</td>
                <td className="px-4 py-3 text-center">{pos.empates}</td>
                <td className="px-4 py-3 text-center">{pos.derrotas}</td>
                <td className="px-4 py-3 text-center">{pos.golesFavor}</td>
                <td className="px-4 py-3 text-center">{pos.golesContra}</td>
                <td className="px-4 py-3 text-center font-medium">
                  {pos.diferenciaGoles > 0 ? `+${pos.diferenciaGoles}` : pos.diferenciaGoles}
                </td>
                <td className="px-4 py-3 text-center font-bold text-lg">{pos.puntos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <table className="w-full bg-white shadow rounded overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3">#</th>
              <th className="text-left px-4 py-3">Jugador</th>
              <th className="text-left px-4 py-3">Equipo</th>
              <th className="text-left px-4 py-3">Posición</th>
              <th className="text-center px-4 py-3">Goles</th>
              <th className="text-center px-4 py-3">Penales</th>
            </tr>
          </thead>
          <tbody>
            {goleadores.map((g, idx) => (
              <tr key={g.jugadorId} className={`border-t hover:bg-gray-50 ${idx === 0 ? "bg-yellow-50" : ""}`}>
                <td className="px-4 py-3 font-medium">{idx + 1}</td>
                <td className="px-4 py-3 font-medium">{g.nombres} {g.apellidos}</td>
                <td className="px-4 py-3">{g.equipo}</td>
                <td className="px-4 py-3">{g.posicion}</td>
                <td className="px-4 py-3 text-center font-bold text-lg">{g.totalGoles}</td>
                <td className="px-4 py-3 text-center">{g.penales}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
