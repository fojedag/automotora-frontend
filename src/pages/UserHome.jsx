import React from 'react';
import { useAuth } from '../context/AuthContext';
import EstadoCarga from '../components/EstadoCarga';
import UserProfile from '../components/UserProfile';
import { useCarga } from '../hooks/useCarga';
import { ordenService } from '../services/ordenService';
import { formatearPrecio } from '../utils/formato';
export default function UserHome() {
  const { usuario } = useAuth();
  const { datos, cargando, error } = useCarga(() => ordenService.listar(), []);
  const boletas = datos || [];
  return (
    <main className="container my-5">
      <section className="p-4 text-white rounded mb-4" style={{ backgroundColor: '#1d2530' }}><h3>Bienvenido, {usuario?.nombre}</h3><p className="mb-0">RUN: {usuario?.run} · {usuario?.correo}</p></section>
      <h4 className="fw-bold mb-3">🧾 Mi Historial de Compras</h4>
      <EstadoCarga cargando={cargando} error={error}>
        <table className="table"><thead><tr><th>Boleta #</th><th>Fecha</th><th>Total</th><th>Estado</th></tr></thead><tbody>
          {boletas.map((b) => <tr key={b.id}><td>#{b.id}</td><td>{new Date(b.fecha).toLocaleString('es-CL')}</td><td>{formatearPrecio(b.total)}</td><td>{b.estado}</td></tr>)}
          {boletas.length === 0 && <tr><td colSpan="4" className="text-center text-muted">Aún no tienes compras.</td></tr>}
        </tbody></table>
      </EstadoCarga>
      <div className="mt-4"><UserProfile /></div>
    </main>
  );
}
