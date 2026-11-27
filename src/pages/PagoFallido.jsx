import React from 'react';
import { Link, useLocation } from 'react-router-dom';
export default function PagoFallido() {
  return (
    <div className="container py-5 text-center"><div className="card p-5 mx-auto" style={{ maxWidth: '550px' }}>
      <h2 className="text-danger fw-bold">❌ Error en el Pago</h2>
      <p>{useLocation().state?.mensaje || 'No se pudo procesar la compra.'}</p>
      <Link to="/carrito" className="btn btn-danger w-auto">Volver al Carrito</Link>
    </div></div>
  );
}