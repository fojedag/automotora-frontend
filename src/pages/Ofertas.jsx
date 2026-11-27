import React from 'react';
import ProductCard from '../components/ProductCard';
import EstadoCarga from '../components/EstadoCarga';
import { useCarga } from '../hooks/useCarga';
import { productoService } from '../services/productoService';
export default function Ofertas() {
  const { datos, cargando, error } = useCarga(() => productoService.listar(), []);
  const ofertas = (datos || []).filter((p) => p.enOferta);
  return (
    <main className="main-content"><div className="section-header text-center"><h1 className="section-title">🔥 Ofertas Especiales</h1></div>
      <EstadoCarga cargando={cargando} error={error}>
        {ofertas.length === 0 ? <p className="text-center text-muted">No hay ofertas vigentes.</p> : (
          <div className="product-grid">{ofertas.map((a) => <ProductCard key={a.id} id={a.id} imagen={a.imagen} categoria={a.categoriaNombre} titulo={a.titulo} precio={a.precioFinal} precioAnterior={a.precio} stock={a.stock} esOferta />)}</div>
        )}
      </EstadoCarga>
    </main>
  );
}
