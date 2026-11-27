import React from 'react';
// Muestra "Cargando", el mensaje de error, o el contenido cuando los datos ya llegaron.
export default function EstadoCarga({ cargando, error, children }) {
  if (cargando) return <div className="text-center py-4 text-muted">Cargando...</div>;
  if (error) return <div className="alert alert-danger" role="alert">{error}</div>;
  return children;
}
