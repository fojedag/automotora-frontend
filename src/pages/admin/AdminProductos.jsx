import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useAuth } from '../../context/AuthContext';
import { useCarga } from '../../hooks/useCarga';
import { productoService } from '../../services/productoService';
import { categoriaService } from '../../services/categoriaService';
import { extraerMensajeError } from '../../services/api';
import { formatearPrecio, normalizarRutaImagen } from '../../utils/formato';
const vacio = { titulo: '', descripcion: '', precio: '', precioOferta: '', stock: '', imagen: '', categoriaId: '' };
export default function AdminProductos() {
  const esAdmin = useAuth().rol === 'ADMINISTRADOR';
  const { datos, cargando, error, recargar } = useCarga(() => Promise.all([productoService.listar(), categoriaService.listar()]), []);
  const [productos, categorias] = datos || [[], []];
  const [form, setForm] = useState(vacio); const [editId, setEditId] = useState(null); const [msg, setMsg] = useState('');
  const [abierto, setAbierto] = useState(null); const [detalle, setDetalle] = useState(null);
  const catId = form.categoriaId || categorias[0]?.id || '';
  const guardar = async (e) => {
    e.preventDefault(); setMsg('');
    const payload = { titulo: form.titulo, descripcion: form.descripcion, precio: Number(form.precio), precioOferta: form.precioOferta === '' ? null : Number(form.precioOferta), stock: Number(form.stock), imagen: form.imagen || null, categoriaId: Number(catId) };
    try { if (editId) await productoService.actualizar(editId, payload); else await productoService.crear(payload); setForm(vacio); setEditId(null); recargar(); }
    catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  const editar = (p) => { setEditId(p.id); setMsg(''); setForm({ titulo: p.titulo, descripcion: p.descripcion || '', precio: p.precio, precioOferta: p.precioOferta ?? '', stock: p.stock, imagen: p.imagen || '', categoriaId: p.categoriaId }); };
  const cancelar = () => { setEditId(null); setForm(vacio); };
  const eliminar = async (p) => {
    if (!window.confirm(`¿Eliminar "${p.titulo}"?`)) return;
    try { setMsg(''); await productoService.eliminar(p.id); recargar(); } catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  const verDetalle = async (id) => {
    if (abierto === id) { setAbierto(null); setDetalle(null); return; }
    try { setMsg(''); setDetalle(await productoService.obtenerPorId(id)); setAbierto(id); } catch (ex) { setMsg(extraerMensajeError(ex)); }
  };
  const set = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });
  return (
    <AdminLayout><h2 className="fw-bold mb-3">Productos (Vehículos)</h2>
      {msg && <div className="alert alert-danger" role="alert">{msg}</div>}
      <EstadoCarga cargando={cargando} error={error}>
        {esAdmin && (
          <form onSubmit={guardar} className="card p-3 mb-4 row g-2">
            <h6 className="fw-bold">{editId ? `Editando vehículo #${editId}` : 'Nuevo vehículo'}</h6>
            <div className="col-md-3"><input className="form-control" placeholder="Título" required value={form.titulo} onChange={set('titulo')} /></div>
            <div className="col-md-3"><input className="form-control" placeholder="Descripción" value={form.descripcion} onChange={set('descripcion')} /></div>
            <div className="col-md-2"><select className="form-select" value={catId} onChange={set('categoriaId')}>{categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>
            <div className="col-md-2"><input type="number" min="1" className="form-control" placeholder="Precio" required value={form.precio} onChange={set('precio')} /></div>
            <div className="col-md-2"><input type="number" min="1" className="form-control" placeholder="Precio oferta" value={form.precioOferta} onChange={set('precioOferta')} /></div>
            <div className="col-md-2"><input type="number" min="0" className="form-control" placeholder="Stock" required value={form.stock} onChange={set('stock')} /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Imagen (ej: img/civic.jpg)" value={form.imagen} onChange={set('imagen')} /></div>
            <div className="col-md-6 d-flex gap-2"><button type="submit" className="btn btn-danger fw-bold w-auto">{editId ? 'Guardar cambios' : '+ Agregar'}</button>{editId && <button type="button" className="btn btn-secondary w-auto" onClick={cancelar}>Cancelar</button>}</div>
          </form>
        )}
        <table className="table"><thead><tr><th>ID</th><th>Título</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Acción</th></tr></thead><tbody>
          {productos.map((p) => (
            <React.Fragment key={p.id}>
              <tr><td>{p.id}</td><td>{p.titulo}</td><td>{p.categoriaNombre}</td><td>{p.enOferta ? <><s className="text-muted">{formatearPrecio(p.precio)}</s> {formatearPrecio(p.precioFinal)}</> : formatearPrecio(p.precio)}</td><td>{p.stock}</td>
                <td className="d-flex gap-1">
                  <button type="button" className="btn btn-sm btn-outline-dark w-auto" onClick={() => verDetalle(p.id)}>{abierto === p.id ? 'Ocultar' : 'Ver detalle'}</button>
                  {esAdmin && <button type="button" className="btn btn-sm btn-outline-primary w-auto" onClick={() => editar(p)}>Editar</button>}
                  {esAdmin && <button type="button" onClick={() => eliminar(p)} className="btn btn-sm btn-outline-danger w-auto">Eliminar</button>}
                </td></tr>
              {abierto === p.id && detalle && (
                <tr><td colSpan="6" className="bg-light"><div className="d-flex gap-3 align-items-center">
                  <img src={normalizarRutaImagen(detalle.imagen)} alt={detalle.titulo} style={{ width: '140px' }} className="rounded" />
                  <div><strong>{detalle.titulo}</strong> · {detalle.categoriaNombre}<br />{detalle.descripcion}<br />Precio: {formatearPrecio(detalle.precioFinal)} · Stock: {detalle.stock}</div>
                </div></td></tr>
              )}
            </React.Fragment>
          ))}
        </tbody></table>
      </EstadoCarga>
    </AdminLayout>
  );
}
