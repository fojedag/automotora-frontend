import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import EstadoCarga from '../components/EstadoCarga';
import { useCarga } from '../hooks/useCarga';
import { productoService } from '../services/productoService';
// Código del video de YouTube (lo que va después de "embed/" en el enlace de «Insertar»).
const VIDEO_ID = '0gN_z8uxZU8';

export default function Home() {
  const navigate = useNavigate();
  const { datos, cargando, error } = useCarga(() => productoService.listar(), []);
  const productos = datos || [];
  return (
    <main className="main-content">
      <section className="hero-banner shadow-sm"><h1>Encuentra tu próximo vehículo en AutoMotors</h1><p className="text-muted">Calidad garantizada y entrega inmediata en todo Chile.</p></section>
      <section className="mb-5"><h2 className="titulo-seccion">Categorías Destacadas</h2><div className="row g-3 text-center">
        {['Sedán', 'SUV', 'Deportivo', 'Camioneta'].map((cat) => <div className="col-6 col-md-3" key={cat}><button type="button" onClick={() => navigate('/categorias', { state: { categoria: cat } })} className="btn btn-dark w-100 py-3 fw-bold">{cat}</button></div>)}
      </div></section>
      {VIDEO_ID && (
        <section className="mb-5"><h2 className="titulo-seccion">Conoce AutoMotors</h2>
          <div className="ratio ratio-16x9">
            <iframe src={`https://www.youtube.com/embed/${VIDEO_ID}`} title="Video de presentación de AutoMotors" allowFullScreen></iframe>
          </div>
        </section>
      )}
      <section className="mb-5"><h2 className="titulo-seccion">Catálogo Completo</h2>
        <EstadoCarga cargando={cargando} error={error}>
          <div className="product-grid">
            {productos.map((a) => <ProductCard key={a.id} id={a.id} imagen={a.imagen} categoria={a.categoriaNombre} titulo={a.titulo} precio={a.precioFinal} precioAnterior={a.enOferta ? a.precio : undefined} esOferta={a.enOferta} stock={a.stock} />)}
          </div>
        </EstadoCarga>
      </section>
    </main>
  );
}
