import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, rutaInicioPorRol } from '../context/AuthContext';
const RutaProtegida = ({ roles = [], children }) => {
  const { estaAutenticado, rol, cargandoSesion } = useAuth();
  if (cargandoSesion) return <div className="text-center py-5 text-muted">Verificando sesión...</div>;
  if (!estaAutenticado) return <Navigate to="/login" replace />;
  if (roles.length > 0 && !roles.includes(rol)) return <Navigate to={rutaInicioPorRol(rol)} replace />;
  return children;
};
export default RutaProtegida;
