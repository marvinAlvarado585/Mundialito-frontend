import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5138/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Equipos ──────────────────────────────────────────────
export const equiposApi = {
  obtenerTodos: (params?: Record<string, any>) =>
    api.get('/equipos', { params }),
  obtenerPorId: (id: number) =>
    api.get(`/equipos/${id}`),
  crear: (data: { nombre: string; nombreCorto: string; grupo?: string; logoUrl?: string }) =>
    api.post('/equipos', data),
  actualizar: (id: number, data: { id: number; nombre: string; nombreCorto: string; grupo?: string; logoUrl?: string }) =>
    api.put(`/equipos/${id}`, data),
  eliminar: (id: number) =>
    api.delete(`/equipos/${id}`),
};

// ── Jugadores ────────────────────────────────────────────
export const jugadoresApi = {
  obtenerTodos: (params?: Record<string, any>) =>
    api.get('/jugadores', { params }),
  obtenerPorId: (id: number) =>
    api.get(`/jugadores/${id}`),
  crear: (data: { equipoId: number; nombres: string; apellidos: string; numero: number; posicion: string }) =>
    api.post('/jugadores', data),
};

// ── Partidos ─────────────────────────────────────────────
export const partidosApi = {
  obtenerTodos: (params?: Record<string, any>) =>
    api.get('/partidos', { params }),
  obtenerPorId: (id: number) =>
    api.get(`/partidos/${id}`),
  crear: (data: { equipoLocalId: number; equipoVisitanteId: number; fechaHora: string; sede: string }) =>
    api.post('/partidos', data),
  registrarResultado: (id: number, data: { partidoId: number; golesLocal: number; golesVisitante: number }) =>
    api.post(`/partidos/${id}/resultado`, data),
};

// ── Torneo ───────────────────────────────────────────────
export const torneoApi = {
  posiciones: () =>
    api.get('/torneo/posiciones'),
  goleadores: (params?: Record<string, any>) =>
    api.get('/torneo/goleadores', { params }),
};

export default api;
