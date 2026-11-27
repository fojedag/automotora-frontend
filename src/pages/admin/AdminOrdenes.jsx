import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useAuth } from '../../context/AuthContext';
import { useCarga } from '../../hooks/useCarga';
import { ordenService } from '../../services/ordenService';
import { extraerMensajeError } from '../../services/api';
import { formatearPrecio } from '../../utils/formato';
export default function AdminOrdenes() {
  const esAdmin = useAuth().rol === 'ADMINISTRADOR';
  const { datos, cargando, error, recargar } = useCarga(() => ordenService.listar(), []);
  const ordenes = datos || [];
  const [abierta, setAbierta] = useState(null); const [detalle, setDetalle] = useState(null); const [msg, setMsg] = useState('');
  const verDetalle = async (id) => {
    if (abierta === id) { setAbierta(null); setDetalle(null); return; }
    try { setMsg(''); setDetalle(await ordenService.obtenerPorId(id)); setAbierta(id); } catch (e) { setMsg(extraerMensajeError(e)); }
  };
  const cambiarEstado = async (id, estado) => {
    try { setMsg(''); await ordenService.cambiarEstado(id, estado); setAbierta(null); setDetalle(null); recargar(); } catch (e) { setMsg(extraerMensajeError(e)); recargar(); }
  };
  return (
    <AdminLayout><h2 className="fw-bold mb-3">Órdenes / Boletas</h2>
      {msg && <div className="alert alert-danger" role="alert">{msg}</div>}
      <EstadoCarga cargando={cargando} error={error}>
        <table className="table"><thead><tr><th>#</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th></th></tr></thead><tbody>
          {ordenes.map((o) => (
            <React.Fragment key={o.id}>
              <tr><td>#{o.id}</td><td>{new Date(o.fecha).toLocaleString('es-CL')}</td><td>{o.usuarioNombre}</td><td>{formatearPrecio(o.total)}</td>
                <td>{esAdmin ? <select value={o.estado} onChange={(e) => cambiarEstado(o.id, e.target.value)}><option value="PAGADA">PAGADA</option><option value="ENTREGADA">ENTREGADA</option><option value="ANULADA">ANULADA</option></select> : o.estado}</td>
                <td><button type="button" className="btn btn-sm btn-outline-dark w-auto" onClick={() => verDetalle(o.id)}>{abierta === o.id ? 'Ocultar' : 'Ver detalle'}</button></td></tr>
              {abierta === o.id && detalle && (
                <tr><td colSpan="6" className="bg-light">
                  <strong>Cliente:</strong> {detalle.usuarioNombre} ({detalle.usuarioCorreo})
                  <table className="table table-sm mt-2 mb-0"><thead><tr><th>Vehículo</th><th>Cant.</th><th>Precio unit.</th><th>Subtotal</th></tr></thead><tbody>
                    {detalle.detalles.map((d) => <tr key={d.id}><td>{d.productoTitulo}</td><td>{d.cantidad}</td><td>{formatearPrecio(d.precioUnitario)}</td><td>{formatearPrecio(d.subtotal)}</td></tr>)}
                  </tbody></table>
                </td></tr>
              )}
            </React.Fragment>
          ))}
          {ordenes.length === 0 && <tr><td colSpan="6" className="text-center text-muted">No hay órdenes registradas.</td></tr>}
        </tbody></table>
      </EstadoCarga>
    </AdminLayout>
  );
}
