import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useCarga } from '../../hooks/useCarga';
import { usuarioService } from '../../services/usuarioService';
import { extraerMensajeError } from '../../services/api';
export default function AdminPerfil() {
  const { datos: p, cargando, error } = useCarga(() => usuarioService.obtenerPerfil(), []);
  const [nombre, setNombre] = useState(null); const [msg, setMsg] = useState(''); const [ok, setOk] = useState('');
  const valor = nombre ?? p?.nombre ?? '';
  const guardar = async (e) => {
    e.preventDefault(); setMsg(''); setOk('');
    try { await usuarioService.actualizarPerfil({ nombre: valor }); setOk('Datos actualizados correctamente.'); } catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  return (
    <AdminLayout><h2 className="fw-bold mb-3">Mi Perfil</h2>
      <EstadoCarga cargando={cargando} error={error}>
        {p && <form onSubmit={guardar} className="card p-4" style={{ maxWidth: '450px' }}>
          {ok && <div className="alert alert-success">{ok}</div>}{msg && <div className="alert alert-danger" role="alert">{msg}</div>}
          <p>Correo: {p.correo} ({p.rol})</p>
          <input className="form-control mb-3" required value={valor} onChange={(e) => setNombre(e.target.value)} />
          <button type="submit" className="btn btn-danger fw-bold">Guardar</button>
        </form>}
      </EstadoCarga>
    </AdminLayout>
  );
}
