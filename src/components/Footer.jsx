import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Pie de página informativo de la tienda (no se muestra dentro del panel de administración).
export default function Footer() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <div className="container">
        <div className="row g-3">
          <div className="col-md-4">
            <h5>AutoMotors</h5>
            <p className="mb-0">Venta de vehículos con entrega inmediata en todo Chile.</p>
          </div>
          <div className="col-md-4">
            <h5>Navegación</h5>
            <ul className="list-unstyled mb-0">
              <li><Link className="text-light" to="/">Inicio</Link></li>
              <li><Link className="text-light" to="/categorias">Categorías</Link></li>
              <li><Link className="text-light" to="/ofertas">Ofertas</Link></li>
              <li><Link className="text-light" to="/blogs">Blog</Link></li>
              <li><Link className="text-light" to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contacto</h5>
            <address className="mb-0">contacto@automotors.cl<br />Santiago, Chile</address>
          </div>
        </div>
        <hr />
        <p className="text-center small mb-0">© 2026 AutoMotors. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
