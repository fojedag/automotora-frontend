import api from './api';
export const ordenService = {
  listar: async () => (await api.get('/boletas')).data,
  obtenerPorId: async (id) => (await api.get(`/boletas/${id}`)).data,
  crear: async (items) => (await api.post('/boletas', { items })).data,
  cambiarEstado: async (id, estado) => (await api.patch(`/boletas/${id}/estado`, { estado })).data,
};