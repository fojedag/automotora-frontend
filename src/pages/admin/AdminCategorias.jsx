import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useCarga } from '../../hooks/useCarga';
import { categoriaService } from '../../services/categoriaService';
import { extraerMensajeError } from '../../services/api';
export default function AdminCategorias() {
  const { datos, cargando, error, recargar } = useCarga(() => categoriaService.listar(), []);
  const cats = datos || [];
  const [nombre, setNombre] = useState(''); const [descripcion, setDescripcion] = useState(''); const [editId, setEditId] = useState(null); const [msg, setMsg] = useState('');
  const limpiar = () => { setNombre(''); setDescripcion(''); setEditId(null); };
  const guardar = async (e) => {
    e.preventDefault(); setMsg('');
    try { if (editId) await categoriaService.actualizar(editId, { nombre, descripcion }); else await categoriaService.crear({ nombre, descripcion }); limpiar(); recargar(); }
    catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  const editar = (c) => { setEditId(c.id); setNombre(c.nombre); setDescripcion(c.descripcion || ''); setMsg(''); };
  const eliminar = async (c) => {
    if (!window.confirm(`¿Eliminar la categoría "${c.nombre}"?`)) return;
    try { setMsg(''); await categoriaService.eliminar(c.id); recargar(); } catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  return (
    <AdminLayout><h2 className="fw-bold mb-3">Categorías</h2>
      {msg && <div className="alert alert-danger" role="alert">{msg}</div>}
      <form onSubmit={guardar} className="card p-3 mb-3 row g-2">
        <div className="col-md-4"><input className="form-control" placeholder="Nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} /></div>
        <div className="col-md-4"><input className="form-control" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} /></div>
        <div className="col-md-4 d-flex gap-2"><button type="submit" className="btn btn-danger fw-bold w-auto">{editId ? 'Guardar cambios' : 'Agregar'}</button>{editId && <button type="button" className="btn btn-secondary w-auto" onClick={limpiar}>Cancelar</button>}</div>
      </form>
      <EstadoCarga cargando={cargando} error={error}>
        <table className="table"><thead><tr><th>ID</th><th>Nombre</th><th>Descripción</th><th></th></tr></thead><tbody>
          {cats.map((c) => <tr key={c.id}><td>{c.id}</td><td>{c.nombre}</td><td>{c.descripcion}</td><td className="d-flex gap-1"><button type="button" onClick={() => editar(c)} className="btn btn-sm btn-outline-primary w-auto">Editar</button><button type="button" onClick={() => eliminar(c)} className="btn btn-sm btn-outline-danger w-auto">Eliminar</button></td></tr>)}
        </tbody></table>
      </EstadoCarga>
    </AdminLayout>
  );
}
