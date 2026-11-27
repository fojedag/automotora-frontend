import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import EstadoCarga from '../components/EstadoCarga';
import { useCarga } from '../hooks/useCarga';
import { productoService } from '../services/productoService';
import { categoriaService } from '../services/categoriaService';
export default function Categorias() {
  const location = useLocation();
  const { datos, cargando, error } = useCarga(() => Promise.all([productoService.listar(), categoriaService.listar()]), []);
  const [productos, categorias] = datos || [[], []];
  const [activa, setActiva] = useState(location.state?.categoria || 'Todas');
  const filtrados = activa === 'Todas' ? productos : productos.filter((p) => p.categoriaNombre === activa);
  return (
    <main className="main-content">
      <div className="section-header"><h1 className="section-title">Categorías de Vehículos</h1></div>
      <EstadoCarga cargando={cargando} error={error}>
        <div className="d-flex gap-2 flex-wrap mb-4 justify-content-center">
          <button type="button" onClick={() => setActiva('Todas')} className={`btn w-auto px-4 ${activa === 'Todas' ? 'btn-danger' : 'btn-dark'}`}>Todas</button>
          {categorias.map((c) => <button key={c.id} type="button" onClick={() => setActiva(c.nombre)} className={`btn w-auto px-4 ${activa === c.nombre ? 'btn-danger' : 'btn-dark'}`}>{c.nombre}</button>)}
        </div>
        <div className="product-grid">{filtrados.map((a) => <ProductCard key={a.id} id={a.id} imagen={a.imagen} categoria={a.categoriaNombre} titulo={a.titulo} precio={a.precioFinal} precioAnterior={a.enOferta ? a.precio : undefined} esOferta={a.enOferta} stock={a.stock} />)}</div>
      </EstadoCarga>
    </main>
  );
}
