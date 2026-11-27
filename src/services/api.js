import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';
const api = axios.create({ baseURL: API_URL, timeout: 15000, headers: { 'Content-Type': 'application/json' } });

// Manejo centralizado de los tokens guardados en el navegador (persisten tras recargar la pagina)
export const tokens = {
  get access() { return localStorage.getItem('token'); },
  get refresh() { return localStorage.getItem('refreshToken'); },
  guardar(access, refresh) { localStorage.setItem('token', access); if (refresh) localStorage.setItem('refreshToken', refresh); },
  borrar() { localStorage.removeItem('token'); localStorage.removeItem('refreshToken'); localStorage.removeItem('usuario'); },
};

// Interceptor de peticion: agrega el access token a toda peticion si hay sesion
api.interceptors.request.use((c) => { const t = tokens.access; if (t) c.headers.Authorization = `Bearer ${t}`; return c; });

// Interceptor de respuesta: si el access token vencio (401) lo renueva con el refresh token y repite la peticion
let renovando = null;
const cerrarSesionForzado = () => { tokens.borrar(); window.dispatchEvent(new Event('authExpired')); };
api.interceptors.response.use((r) => r, async (e) => {
  const original = e.config;
  const esAuth = original?.url?.includes('/auth/');
  if (e.response?.status === 401 && original && !esAuth) {
    if (!original._reintento && tokens.refresh) {
      original._reintento = true;
      try {
        renovando = renovando || axios.post(`${API_URL}/auth/refresh`, { refreshToken: tokens.refresh }).finally(() => { renovando = null; });
        const { data } = await renovando;
        tokens.guardar(data.token, data.refreshToken);
        original.headers.Authorization = `Bearer ${data.token}`;
        return api(original);
      } catch { cerrarSesionForzado(); return Promise.reject(e); }
    }
    cerrarSesionForzado();
  }
  return Promise.reject(e);
});

export const extraerMensajeError = (e, fb = 'Error de comunicación con el servidor.') => e.response?.data?.mensaje || (e.response?.data?.errores ? Object.values(e.response.data.errores).join(' ') : null) || (e.response?.status === 403 ? 'Sin permisos.' : (e.code === 'ERR_NETWORK' || !e.response) ? 'No se pudo conectar con el servidor.' : fb);
export default api;
