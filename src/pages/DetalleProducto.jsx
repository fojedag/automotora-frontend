import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import EstadoCarga from '../components/EstadoCarga';
import { useCarga } from '../hooks/useCarga';
import { productoService } from '../services/productoService';
import { formatearPrecio, normalizarRutaImagen } from '../utils/formato';
export default function DetalleProducto() {
  const { id } = useParams(); const navigate = useNavigate(); const [cant, setCant] = useState(1); const [msg, setMsg] = useState('');
  const { datos: p, cargando, error } = useCarga(() => productoService.obtenerPorId(id), [id]);
  const agregar = () => {
    const ca = JSON.parse(localStorage.getItem('carrito') || '[]');
    const ex = ca.find((i) => i.id === p.id);
    const nc = ex ? ca.map((i) => i.id === p.id ? { ...i, cantidad: i.cantidad + cant } : i) : [...ca, { id: p.id, imagen: normalizarRutaImagen(p.imagen), categoria: p.categoriaNombre, titulo: p.titulo, precio: Number(p.precioFinal), cantidad: cant }];
    localStorage.setItem('carrito', JSON.stringify(nc)); window.dispatchEvent(new Event('cartUpdated')); setMsg('Agregado al carrito.');
  };
  return (
    <main className="main-content">
      <button type="button" onClick={() => navigate(-1)} className="btn btn-outline-secondary w-auto mb-3">← Volver</button>
      <EstadoCarga cargando={cargando} error={error}>
        {p && (<>
          {msg && <div className="alert alert-success">{msg}</div>}
          <div className="card shadow-sm border-0 p-4"><div className="row g-4">
            <div className="col-md-6"><img src={normalizarRutaImagen(p.imagen)} alt={p.titulo} className="img-fluid rounded" /></div>
            <div className="col-md-6"><span className="badge bg-danger">{p.categoriaNombre}</span><h1 className="fw-bold">{p.titulo}</h1>
              {p.enOferta && <div className="text-muted text-decoration-line-through">{formatearPrecio(p.precio)}</div>}
              <h3 className="text-success fw-bold">{formatearPrecio(p.precioFinal)}</h3><p>{p.descripcion}</p><p>Stock: {p.stock}</p>
              <input type="number" min="1" max={p.stock} value={cant} onChange={(e) => setCant(Math.max(1, Number(e.target.value)))} className="form-control mb-3" style={{ width: '90px' }} />
              <div className="d-flex gap-2"><button type="button" className="btn-primario" disabled={p.stock <= 0} onClick={agregar}>Agregar</button><Link to="/carrito" className="btn btn-dark w-100 text-center">Carrito</Link></div>
            </div>
          </div></div>
        </>)}
      </EstadoCarga>
    </main>
  );
}
