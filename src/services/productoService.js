import api from './api';
export const productoService = {
  listar: async () => (await api.get('/productos')).data,
  obtenerPorId: async (id) => (await api.get(`/productos/${id}`)).data,
  crear: async (p) => (await api.post('/productos', p)).data,
  actualizar: async (id, p) => (await api.put(`/productos/${id}`, p)).data,
  eliminar: async (id) => { await api.delete(`/productos/${id}`); },
};