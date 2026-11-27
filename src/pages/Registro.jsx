import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { regionesYcomunas } from '../utils/datosChile';
import { authService } from '../services/authService';
import { extraerMensajeError } from '../services/api';
export default function Registro() {
  const navigate = useNavigate();
  const [run, setRun] = useState(''); const [nombre, setNombre] = useState(''); const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState(''); const [region, setRegion] = useState(''); const [comuna, setComuna] = useState('');
  const [errSrv, setErrSrv] = useState(''); const [ok, setOk] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault(); setErrSrv('');
    try { await authService.registro({ run, nombre, correo, password, region, comuna }); setOk(true); setTimeout(() => navigate('/login'), 1500); }
    catch (ex) { setErrSrv(extraerMensajeError(ex, 'Error al registrar.')); }
  };
  return (
    <main className="main-content"><div className="caja-formulario shadow-sm">
      <h2 className="text-center fw-bold mb-4">Registro de Cliente</h2>
      {ok && <div className="alert alert-success">¡Cuenta creada! Redirigiendo...</div>}
      {errSrv && <div className="alert alert-danger">{errSrv}</div>}
      <form onSubmit={handleSubmit}>
        <div className="campo"><label>RUN</label><input required value={run} onChange={(e) => setRun(e.target.value)} placeholder="19011022-2" /></div>
        <div className="campo"><label>Nombre</label><input required value={nombre} onChange={(e) => setNombre(e.target.value)} /></div>
        <div className="campo"><label>Correo</label><input type="email" required value={correo} onChange={(e) => setCorreo(e.target.value)} /></div>
        <div className="campo"><label>Contraseña</label><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <div className="campo"><label>Región</label><select required value={region} onChange={(e) => { setRegion(e.target.value); setComuna(''); }}><option value="">Selecciona</option>{Object.keys(regionesYcomunas).map((r) => <option key={r} value={r}>{r}</option>)}</select></div>
        <div className="campo"><label>Comuna</label><select required value={comuna} disabled={!region} onChange={(e) => setComuna(e.target.value)}><option value="">Selecciona</option>{(regionesYcomunas[region] || []).map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
        <button type="submit" className="btn-primario">Crear Cuenta</button>
      </form>
      <p className="text-center mt-3 mb-0">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div></main>
  );
}