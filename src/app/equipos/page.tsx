"use client";
import { useEffect, useState } from "react";
import { equiposApi } from "@/lib/api";

interface Equipo {
  id: number;
  nombre: string;
  nombreCorto: string;
  logoUrl: string | null;
  grupo: string;
  activo: boolean;
}

interface PagedResult {
  data: Equipo[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export default function EquiposPage() {
  const [resultado, setResultado] = useState<PagedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");
  const [page, setPage] = useState(1);

  const cargar = async (pageNum: number = 1) => {
    setLoading(true);
    setError("");
    try {
      const params: Record<string, any> = { pageNumber: pageNum, pageSize: 10 };
      if (filtroNombre) params.nombre = filtroNombre;
      const res = await equiposApi.obtenerTodos(params);
      setResultado(res.data);
      setPage(pageNum);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al cargar equipos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Equipos</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Filtrar por nombre..."
          value={filtroNombre}
          onChange={(e) => setFiltroNombre(e.target.value)}
          className="border rounded px-3 py-2 flex-1"
        />
        <button onClick={() => cargar(1)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Buscar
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
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Nombre</th>
                <th className="text-left px-4 py-3">Corto</th>
                <th className="text-left px-4 py-3">Grupo</th>
                <th className="text-left px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {resultado?.data.map((equipo) => (
                <tr key={equipo.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{equipo.id}</td>
                  <td className="px-4 py-3 font-medium">{equipo.nombre}</td>
                  <td className="px-4 py-3">{equipo.nombreCorto}</td>
                  <td className="px-4 py-3">{equipo.grupo}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-sm ${equipo.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {equipo.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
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
