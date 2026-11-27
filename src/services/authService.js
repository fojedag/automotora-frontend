import api from './api';
export const authService = {
  login: async (correo, password) => (await api.post('/auth/login', { correo, password })).data,
  registro: async (datos) => (await api.post('/auth/registro', datos)).data,
};