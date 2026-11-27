import api from './api';
export const categoriaService = {
  listar: async () => (await api.get('/categorias')).data,
  crear: async (c) => (await api.post('/categorias', c)).data,
  actualizar: async (id, c) => (await api.put(`/categorias/${id}`, c)).data,
  eliminar: async (id) => { await api.delete(`/categorias/${id}`); },
};