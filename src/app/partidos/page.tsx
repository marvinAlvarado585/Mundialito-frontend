"use client";
import { useEffect, useState } from "react";
import { partidosApi } from "@/lib/api";

interface Partido {
  id: number;
  equipoLocalId: number;
  nombreEquipoLocal: string;
  equipoVisitanteId: number;
  nombreEquipoVisitante: string;
  fechaHora: string;
  sede: string;
  estado: string;
  golesLocal: number | null;
  golesVisitante: number | null;
}

interface PagedResult {
  data: Partido[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export default function PartidosPage() {
  const [resultado, setResultado] = useState<PagedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [page, setPage] = useState(1);

  // Estado para registrar resultado
  const [partidoSeleccionado, setPartidoSeleccionado] = useState<number | null>(null);
  const [golesLocal, setGolesLocal] = useState(0);
  const [golesVisitante, setGolesVisitante] = useState(0);

  const cargar = async (pageNum: number = 1) => {
    setLoading(true);
    setError("");
    try {
      const params: Record<string, any> = { pageNumber: pageNum, pageSize: 10 };
      if (filtroEstado) params.estado = filtroEstado;
      const res = await partidosApi.obtenerTodos(params);
      setResultado(res.data);
      setPage(pageNum);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al cargar partidos");
    } finally {
      setLoading(false);
    }
  };

  const registrarResultado = async () => {
    if (partidoSeleccionado === null) return;
    setError("");
    setSuccess("");
    try {
      await partidosApi.registrarResultado(partidoSeleccionado, {
        partidoId: partidoSeleccionado,
        golesLocal,
        golesVisitante,
      });
      setSuccess("Resultado registrado exitosamente");
      setPartidoSeleccionado(null);
      setGolesLocal(0);
      setGolesVisitante(0);
      cargar(page);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al registrar resultado");
    }
  };

  useEffect(() => { cargar(); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Partidos</h1>

      <div className="flex gap-2 mb-4">
        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}
          className="border rounded px-3 py-2">
          <option value="">Todos los estados</option>
          <option value="Programado">Programado</option>
          <option value="Finalizado">Finalizado</option>
          <option value="Cancelado">Cancelado</option>
        </select>
        <button onClick={() => cargar(1)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Filtrar
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}
      {success && <p className="text-green-600 mb-4">{success}</p>}

      {/* Modal para registrar resultado */}
      {partidoSeleccionado !== null && (
        <div className="bg-white border rounded-lg p-4 mb-4 shadow">
          <h3 className="font-bold mb-3">Registrar resultado - Partido #{partidoSeleccionado}</h3>
          <div className="flex items-center gap-4">
            <div>
              <label className="text-sm text-gray-500">Goles Local</label>
              <input type="number" min="0" value={golesLocal}
                onChange={(e) => setGolesLocal(Number(e.target.value))}
                className="border rounded px-3 py-2 w-20 block" />
            </div>
            <span className="text-xl font-bold mt-5">-</span>
            <div>
              <label className="text-sm text-gray-500">Goles Visitante</label>
              <input type="number" min="0" value={golesVisitante}
                onChange={(e) => setGolesVisitante(Number(e.target.value))}
                className="border rounded px-3 py-2 w-20 block" />
            </div>
            <button onClick={registrarResultado}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-5">
              Guardar
            </button>
            <button onClick={() => setPartidoSeleccionado(null)}
              className="text-gray-500 hover:text-gray-700 mt-5">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-gray-500">Cargando...</p>
      ) : (
        <>
          <table className="w-full bg-white shadow rounded overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-3">Fecha</th>
                <th className="text-left px-4 py-3">Local</th>
                <th className="text-center px-4 py-3">Resultado</th>
                <th className="text-left px-4 py-3">Visitante</th>
                <th className="text-left px-4 py-3">Sede</th>
                <th className="text-left px-4 py-3">Estado</th>
                <th className="text-left px-4 py-3">Acción</th>
              </tr>
            </thead>
            <tbody>
              {resultado?.data.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">
                    {new Date(p.fechaHora).toLocaleDateString("es-SV")}
                  </td>
                  <td className="px-4 py-3 font-medium">{p.nombreEquipoLocal}</td>
                  <td className="px-4 py-3 text-center font-bold">
                    {p.golesLocal !== null ? `${p.golesLocal} - ${p.golesVisitante}` : "vs"}
                  </td>
                  <td className="px-4 py-3 font-medium">{p.nombreEquipoVisitante}</td>
                  <td className="px-4 py-3 text-sm">{p.sede}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-sm ${
                      p.estado === "Finalizado" ? "bg-green-100 text-green-700" :
                      p.estado === "Programado" ? "bg-yellow-100 text-yellow-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {p.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {p.estado === "Programado" && (
                      <button onClick={() => setPartidoSeleccionado(p.id)}
                        className="text-blue-600 hover:underline text-sm">
                        Registrar
                      </button>
                    )}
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
