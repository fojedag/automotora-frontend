import React from 'react';
import { Link } from 'react-router-dom';
import { formatearPrecio, normalizarRutaImagen } from '../utils/formato';
const ProductCard = ({ id, imagen, categoria, titulo, precio, precioAnterior, stock, esOferta, onAddToCart }) => {
  const sinStock = typeof stock === 'number' && stock <= 0;
  const handleAgregar = () => {
    if (sinStock) return;
    if (onAddToCart) { onAddToCart(); return; }
    const ca = JSON.parse(localStorage.getItem('carrito') || '[]');
    const ex = ca.find((i) => i.id === id);
    const nc = ex ? ca.map((i) => i.id === id ? { ...i, cantidad: (i.cantidad || 1) + 1 } : i) : [...ca, { id, imagen: normalizarRutaImagen(imagen), categoria, titulo, precio: Number(precio), cantidad: 1 }];
    localStorage.setItem('carrito', JSON.stringify(nc));
    window.dispatchEvent(new Event('cartUpdated'));
  };
  return (
    <div className="product-card position-relative">
      {esOferta && <span className="badge bg-danger position-absolute top-0 end-0 m-2">🔥 Oferta</span>}
      {typeof stock === 'number' && <span className={`badge ${sinStock ? 'bg-secondary' : 'bg-dark'} position-absolute top-0 start-0 m-2`}>{sinStock ? 'Sin stock' : `Stock: ${stock}`}</span>}
      <Link to={`/producto/${id}`}><img src={normalizarRutaImagen(imagen)} alt={titulo} /></Link>
      <div className="card-body">
        <span className="categoria-texto">{categoria}</span>
        <h3><Link to={`/producto/${id}`} className="text-decoration-none text-dark">{titulo}</Link></h3>
        {precioAnterior && <small className="text-muted text-decoration-line-through">{formatearPrecio(precioAnterior)}</small>}
        <div className="precio">{formatearPrecio(precio)}</div>
        <div className="card-footer">
          <Link to={`/producto/${id}`} className="btn btn-outline-dark btn-sm w-auto">Ver detalle</Link>
          <button type="button" className="btn-agregar" disabled={sinStock} onClick={handleAgregar}>{sinStock ? 'Agotado' : '+ Carrito'}</button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;