import api from './api';
export const usuarioService = {
  listar: async () => (await api.get('/usuarios')).data,
  obtenerPerfil: async () => (await api.get('/usuarios/me')).data,
  actualizarPerfil: async (d) => (await api.put('/usuarios/me', d)).data,
  crear: async (u) => (await api.post('/usuarios', u)).data,
  actualizar: async (id, u) => (await api.put(`/usuarios/${id}`, u)).data,
  eliminar: async (id) => { await api.delete(`/usuarios/${id}`); },
};