import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { regionesYcomunas } from '../utils/datosChile';
import { authService } from '../services/authService';
import { extraerMensajeError } from '../services/api';
import { validarRegistro } from '../utils/validaciones';
export default function Registro() {
  const navigate = useNavigate();
  const [run, setRun] = useState(''); const [nombre, setNombre] = useState(''); const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState(''); const [region, setRegion] = useState(''); const [comuna, setComuna] = useState('');
  const [errSrv, setErrSrv] = useState(''); const [ok, setOk] = useState(false); const [errores, setErrores] = useState({});
  const handleSubmit = async (e) => {
    e.preventDefault(); setErrSrv('');
    const errs = validarRegistro({ run, nombre, correo, password, region, comuna });
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;
    try { await authService.registro({ run, nombre, correo, password, region, comuna }); setOk(true); setTimeout(() => navigate('/login'), 1500); }
    catch (ex) { setErrSrv(extraerMensajeError(ex, 'Error al registrar.')); }
  };
  return (
    <main className="main-content"><div className="caja-formulario shadow-sm">
      <h2 className="text-center fw-bold mb-4">Registro de Cliente</h2>
      {ok && <div className="alert alert-success">¡Cuenta creada! Redirigiendo...</div>}
      {errSrv && <div className="alert alert-danger">{errSrv}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="campo"><label htmlFor="run">RUN</label><input id="run" name="run" autoComplete="off" required value={run} onChange={(e) => setRun(e.target.value)} placeholder="19011022-2" />{errores.run && <span className="error-msg">{errores.run}</span>}</div>
        <div className="campo"><label htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" autoComplete="name" required value={nombre} onChange={(e) => setNombre(e.target.value)} />{errores.nombre && <span className="error-msg">{errores.nombre}</span>}</div>
        <div className="campo"><label htmlFor="correo">Correo</label><input id="correo" name="correo" type="email" autoComplete="email" required value={correo} onChange={(e) => setCorreo(e.target.value)} />{errores.correo && <span className="error-msg">{errores.correo}</span>}</div>
        <div className="campo"><label htmlFor="password">Contraseña</label><input id="password" name="password" type="password" minLength={6} autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} />{errores.password && <span className="error-msg">{errores.password}</span>}</div>
        <div className="campo"><label htmlFor="region">Región</label><select id="region" name="region" required value={region} onChange={(e) => { setRegion(e.target.value); setComuna(''); }}><option value="">Selecciona</option>{Object.keys(regionesYcomunas).map((r) => <option key={r} value={r}>{r}</option>)}</select>{errores.region && <span className="error-msg">{errores.region}</span>}</div>
        <div className="campo"><label htmlFor="comuna">Comuna</label><select id="comuna" name="comuna" required value={comuna} disabled={!region} onChange={(e) => setComuna(e.target.value)}><option value="">Selecciona</option>{(regionesYcomunas[region] || []).map((c) => <option key={c} value={c}>{c}</option>)}</select>{errores.comuna && <span className="error-msg">{errores.comuna}</span>}</div>
        <button type="submit" className="btn-primario">Crear Cuenta</button>
      </form>
      <p className="text-center mt-3 mb-0">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div></main>
  );
}