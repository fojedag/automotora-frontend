import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ordenService } from '../services/ordenService';
import { extraerMensajeError } from '../services/api';
import { formatearPrecio } from '../utils/formato';
export default function Pago() {
  const [carrito, setCarrito] = useState([]); const [enviando, setEnviando] = useState(false); const { usuario } = useAuth(); const navigate = useNavigate();
  useEffect(() => { setCarrito(JSON.parse(localStorage.getItem('carrito') || '[]')); }, []);
  const total = carrito.reduce((s, i) => s + Number(i.precio) * (i.cantidad || 1), 0);
  const pagar = async (e) => {
    e.preventDefault();
    if (enviando) return;
    setEnviando(true);
    try {
      const boleta = await ordenService.crear(carrito.map((i) => ({ productoId: i.id, cantidad: i.cantidad || 1 })));
      localStorage.removeItem('carrito'); window.dispatchEvent(new Event('cartUpdated'));
      navigate('/pago-exitoso', { state: { boleta } });
    } catch (err) { navigate('/pago-fallido', { state: { mensaje: extraerMensajeError(err) } }); }
  };
  return (
    <div className="container py-5"><h2 className="fw-bold mb-4">💳 Confirmar Compra</h2>
      <form onSubmit={pagar} className="card p-4" style={{ maxWidth: '500px' }}>
        <p>Comprador: {usuario?.nombre}</p><p className="fs-5 fw-bold">Total: {formatearPrecio(total)}</p>
        <button type="submit" className="btn btn-danger fw-bold" disabled={carrito.length === 0 || enviando}>{enviando ? 'Procesando...' : 'Confirmar Compra'}</button>
      </form>
    </div>
  );
}