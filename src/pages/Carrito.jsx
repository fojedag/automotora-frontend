import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatearPrecio, normalizarRutaImagen } from '../utils/formato';
export default function Carrito() {
  const [carrito, setCarrito] = useState([]); const navigate = useNavigate();
  useEffect(() => { setCarrito(JSON.parse(localStorage.getItem('carrito') || '[]')); }, []);
  const guardar = (nc) => { setCarrito(nc); localStorage.setItem('carrito', JSON.stringify(nc)); window.dispatchEvent(new Event('cartUpdated')); };
  const total = carrito.reduce((s, i) => s + Number(i.precio) * (i.cantidad || 1), 0);
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">🛒 Tu Carrito</h2>
      {carrito.length === 0 ? <Link to="/categorias" className="btn btn-danger w-auto">Ver Catálogo</Link> : (
        <div className="row g-4">
          <div className="col-lg-8"><table className="table"><thead><tr><th>Vehículo</th><th>Precio</th><th>Cant</th><th>Subtotal</th><th></th></tr></thead><tbody>
            {carrito.map((it, idx) => (
              <tr key={idx}><td><img src={normalizarRutaImagen(it.imagen)} alt={it.titulo} style={{ width: '48px' }} className="me-2" />{it.titulo}</td><td>{formatearPrecio(it.precio)}</td><td>{it.cantidad}</td><td>{formatearPrecio(it.precio * it.cantidad)}</td><td><button type="button" onClick={() => guardar(carrito.filter((_, i) => i !== idx))} className="btn btn-sm btn-outline-danger w-auto">X</button></td></tr>
            ))}
          </tbody></table></div>
          <div className="col-lg-4"><div className="card p-4"><h4>Total: {formatearPrecio(total)}</h4><button type="button" onClick={() => navigate('/pago')} className="btn btn-danger w-100 fw-bold">Ir a Pagar</button></div></div>
        </div>
      )}
    </div>
  );
}