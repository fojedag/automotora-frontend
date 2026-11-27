import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useCarga } from '../../hooks/useCarga';
import { usuarioService } from '../../services/usuarioService';
import { extraerMensajeError } from '../../services/api';
const vacio = { run: '', nombre: '', correo: '', password: '', rol: 'CLIENTE', region: 'Región Metropolitana', comuna: 'Santiago' };
export default function AdminUsuarios() {
  const { datos, cargando, error, recargar } = useCarga(() => usuarioService.listar(), []);
  const users = datos || [];
  const [form, setForm] = useState(vacio); const [editId, setEditId] = useState(null); const [msg, setMsg] = useState('');
  const set = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });
  const guardar = async (e) => {
    e.preventDefault(); setMsg('');
    try { if (editId) await usuarioService.actualizar(editId, form); else await usuarioService.crear(form); setForm(vacio); setEditId(null); recargar(); }
    catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  const editar = (u) => { setEditId(u.id); setMsg(''); setForm({ run: u.run, nombre: u.nombre, correo: u.correo, password: '', rol: u.rol, region: u.region || '', comuna: u.comuna || '' }); };
  const cancelar = () => { setEditId(null); setForm(vacio); };
  const eliminar = async (u) => {
    if (!window.confirm(`¿Eliminar al usuario "${u.nombre}"?`)) return;
    try { setMsg(''); await usuarioService.eliminar(u.id); recargar(); } catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  return (
    <AdminLayout><h2 className="fw-bold mb-3">Usuarios</h2>
      {msg && <div className="alert alert-danger" role="alert">{msg}</div>}
      <form onSubmit={guardar} className="card p-3 mb-3 row g-2">
        <h6 className="fw-bold">{editId ? `Editando usuario #${editId}` : 'Nuevo usuario'}</h6>
        <div className="col-md-2"><input className="form-control" placeholder="RUN" required value={form.run} onChange={set('run')} /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Nombre" required value={form.nombre} onChange={set('nombre')} /></div>
        <div className="col-md-3"><input type="email" className="form-control" placeholder="Correo" required value={form.correo} onChange={set('correo')} /></div>
        <div className="col-md-2"><input type="password" className="form-control" placeholder={editId ? 'Nueva clave (opcional)' : 'Clave'} required={!editId} value={form.password} onChange={set('password')} /></div>
        <div className="col-md-2"><select className="form-select" value={form.rol} onChange={set('rol')}><option value="ADMINISTRADOR">ADMINISTRADOR</option><option value="VENDEDOR">VENDEDOR</option><option value="CLIENTE">CLIENTE</option></select></div>
        <div className="col-md-4 d-flex gap-2"><button type="submit" className="btn btn-danger fw-bold w-auto">{editId ? 'Guardar cambios' : '+ Crear'}</button>{editId && <button type="button" className="btn btn-secondary w-auto" onClick={cancelar}>Cancelar</button>}</div>
      </form>
      <EstadoCarga cargando={cargando} error={error}>
        <table className="table"><thead><tr><th>ID</th><th>RUN</th><th>Nombre</th><th>Correo</th><th>Rol</th><th></th></tr></thead><tbody>
          {users.map((u) => <tr key={u.id}><td>{u.id}</td><td>{u.run}</td><td>{u.nombre}</td><td>{u.correo}</td><td>{u.rol}</td><td className="d-flex gap-1"><button type="button" onClick={() => editar(u)} className="btn btn-sm btn-outline-primary w-auto">Editar</button><button type="button" onClick={() => eliminar(u)} className="btn btn-sm btn-outline-danger w-auto">Eliminar</button></td></tr>)}
        </tbody></table>
      </EstadoCarga>
    </AdminLayout>
  );
}
