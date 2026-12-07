import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, rutaInicioPorRol } from '../context/AuthContext';
import { extraerMensajeError } from '../services/api';
export default function Login() {
  const navigate = useNavigate(); const { iniciarSesion } = useAuth();
  const [correo, setCorreo] = useState(''); const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({}); const [errAuth, setErrAuth] = useState(''); const [cargando, setCargando] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault(); setErrAuth('');
    const err = {};
    if (!correo.trim()) err.correo = 'El correo electrónico es obligatorio.';
    if (!password) err.password = 'La contraseña es obligatoria.';
    setErrores(err); if (Object.keys(err).length) return;
    try { setCargando(true); const u = await iniciarSesion(correo.trim(), password); navigate(rutaInicioPorRol(u.rol)); }
    catch (ex) { setErrAuth(extraerMensajeError(ex, 'Credenciales incorrectas.')); } finally { setCargando(false); }
  };
  return (
    <main className="main-content"><div className="caja-formulario shadow-sm">
      <h2 className="text-center fw-bold mb-4">Iniciar Sesión</h2>
      {errAuth && <div className="alert alert-danger" role="alert">{errAuth}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="campo"><label htmlFor="correo">Correo Electrónico</label><input id="correo" type="email" autoComplete="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />{errores.correo && <span className="error-msg">{errores.correo}</span>}</div>
        <div className="campo"><label htmlFor="password">Contraseña</label><input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />{errores.password && <span className="error-msg">{errores.password}</span>}</div>
        <button type="submit" className="btn-primario" disabled={cargando}>{cargando ? 'Ingresando...' : 'Ingresar'}</button>
      </form>
      <p className="text-center mt-3 mb-0">¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
    </div></main>
  );
}