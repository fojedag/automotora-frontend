import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import EstadoCarga from '../../components/EstadoCarga';
import { useCarga } from '../../hooks/useCarga';
import { ordenService } from '../../services/ordenService';
import { productoService } from '../../services/productoService';
import { usuarioService } from '../../services/usuarioService';
import { formatearPrecio } from '../../utils/formato';
export default function AdminHome() {
  const { datos, cargando, error } = useCarga(() => Promise.all([ordenService.listar(), productoService.listar(), usuarioService.listar()]), []);
  const [b, p, u] = datos || [[], [], []];
  const ingresos = b.filter((x) => x.estado !== 'ANULADA').reduce((a, x) => a + Number(x.total || 0), 0);
  return (
    <AdminLayout><h2 className="fw-bold mb-4">Panel de Administración</h2>
      <EstadoCarga cargando={cargando} error={error}>
        <div className="row g-3">
          <div className="col-md-3"><div className="card bg-primary text-white p-3"><div>Órdenes</div><h3>{b.length}</h3></div></div>
          <div className="col-md-3"><div className="card bg-success text-white p-3"><div>Ingresos</div><h4>{formatearPrecio(ingresos)}</h4></div></div>
          <div className="col-md-3"><div className="card bg-warning p-3"><div>Vehículos</div><h3>{p.length}</h3></div></div>
          <div className="col-md-3"><div className="card bg-info p-3"><div>Usuarios</div><h3>{u.length}</h3></div></div>
        </div>
      </EstadoCarga>
    </AdminLayout>
  );
}
