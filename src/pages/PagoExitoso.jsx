import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { formatearPrecio } from '../utils/formato';
export default function PagoExitoso() {
  const boleta = useLocation().state?.boleta;
  return (
    <div className="container py-5 text-center"><div className="card p-5 mx-auto" style={{ maxWidth: '550px' }}>
      <h2 className="text-success fw-bold">✅ ¡Compra Exitosa!</h2>
      {boleta && <p>Boleta #{boleta.id} — Total: {formatearPrecio(boleta.total)}</p>}
      <Link to="/usuario-home" className="btn btn-dark w-auto">Ver Mis Compras</Link>
    </div></div>
  );
}