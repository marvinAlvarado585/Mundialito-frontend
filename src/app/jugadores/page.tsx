"use client";
import { useEffect, useState } from "react";
import { jugadoresApi } from "@/lib/api";

interface Jugador {
  id: number;
  equipoId: number;
  nombreEquipo: string;
  nombres: string;
  apellidos: string;
  numero: number;
  posicion: string;
  activo: boolean;
}

interface PagedResult {
  data: Jugador[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export default function JugadoresPage() {
  const [resultado, setResultado] = useState<PagedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtroEquipo, setFiltroEquipo] = useState("");
  const [page, setPage] = useState(1);

  const cargar = async (pageNum: number = 1) => {
    setLoading(true);
    setError("");
    try {
      const params: Record<string, any> = { pageNumber: pageNum, pageSize: 10 };
      if (filtroEquipo) params.equipoId = filtroEquipo;
      const res = await jugadoresApi.obtenerTodos(params);
      setResultado(res.data);
      setPage(pageNum);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al cargar jugadores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Jugadores</h1>

      <div className="flex gap-2 mb-4">
        <select value={filtroEquipo} onChange={(e) => setFiltroEquipo(e.target.value)}
          className="border rounded px-3 py-2">
          <option value="">Todos los equipos</option>
          <option value="1">Águilas FC</option>
          <option value="2">Tigres United</option>
          <option value="3">Leones SC</option>
          <option value="4">Cóndores CF</option>
        </select>
        <button onClick={() => cargar(1)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Filtrar
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {loading ? (
        <p className="text-gray-500">Cargando...</p>
      ) : (
        <>
          <table className="w-full bg-white shadow rounded overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-3">#</th>
                <th className="text-left px-4 py-3">Nombre</th>
                <th className="text-left px-4 py-3">Equipo</th>
                <th className="text-left px-4 py-3">Posición</th>
              </tr>
            </thead>
            <tbody>
              {resultado?.data.map((j) => (
                <tr key={j.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{j.numero}</td>
                  <td className="px-4 py-3 font-medium">{j.nombres} {j.apellidos}</td>
                  <td className="px-4 py-3">{j.nombreEquipo}</td>
                  <td className="px-4 py-3">{j.posicion}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {resultado && resultado.totalPages > 1 && (
            <div className="flex gap-2 mt-4 justify-center">
              <button onClick={() => cargar(page - 1)} disabled={page <= 1}
                className="px-3 py-1 border rounded disabled:opacity-50">Anterior</button>
              <span className="px-3 py-1">Página {resultado.pageNumber} de {resultado.totalPages}</span>
              <button onClick={() => cargar(page + 1)} disabled={page >= resultado.totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50">Siguiente</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
