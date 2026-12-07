import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { usuarioService } from '../services/usuarioService';
import { tokens } from '../services/api';
const AuthContext = createContext(null);
export const rutaInicioPorRol = (rol) => rol === 'ADMINISTRADOR' ? '/admin' : rol === 'VENDEDOR' ? '/admin/productos' : rol === 'CLIENTE' ? '/usuario-home' : '/';
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [usuario, setUsuario] = useState(() => { try { return JSON.parse(localStorage.getItem('usuario') || 'null'); } catch { return null; } });
  // true mientras se valida con el backend la sesion guardada (evita redirigir al login al recargar con F5)
  const [cargandoSesion, setCargandoSesion] = useState(() => Boolean(localStorage.getItem('token')));
  const rol = usuario?.rol || null;
  const cerrarSesion = useCallback(() => { tokens.borrar(); localStorage.removeItem('carrito'); window.dispatchEvent(new Event('cartUpdated')); setToken(null); setUsuario(null); navigate('/login'); }, [navigate]);
  useEffect(() => {
    const h = () => { setToken(null); setUsuario(null); navigate('/login'); };
    window.addEventListener('authExpired', h);
    return () => window.removeEventListener('authExpired', h);
  }, [navigate]);
  // Al cargar la app: si hay token guardado, se valida contra el backend y se refrescan los datos reales del usuario (rol incluido)
  useEffect(() => {
    if (!localStorage.getItem('token')) return undefined;
    let activo = true;
    usuarioService.obtenerPerfil()
      .then((u) => { if (activo) { localStorage.setItem('usuario', JSON.stringify(u)); setUsuario(u); } })
      .catch(() => {})
      .finally(() => { if (activo) setCargandoSesion(false); });
    return () => { activo = false; };
  }, []);
  const iniciarSesion = async (correo, password) => {
    const res = await authService.login(correo, password);
    tokens.guardar(res.token, res.refreshToken); localStorage.setItem('usuario', JSON.stringify(res.usuario));
    setToken(res.token); setUsuario(res.usuario);
    return res.usuario;
  };
  const actualizarUsuarioSesion = (u) => { localStorage.setItem('usuario', JSON.stringify(u)); setUsuario(u); };
  return <AuthContext.Provider value={{ token, usuario, rol, cargandoSesion, estaAutenticado: Boolean(token && usuario), iniciarSesion, cerrarSesion, actualizarUsuarioSesion }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
