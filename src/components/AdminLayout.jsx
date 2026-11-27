import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const AdminLayout = ({ children }) => {
  const location = useLocation();
  const { usuario, rol, cerrarSesion } = useAuth();
  const items = [
    { label: 'Dashboard', path: '/admin', icon: '📊', roles: ['ADMINISTRADOR'] },
    { label: 'Órdenes', path: '/admin/ordenes', icon: '🛒', roles: ['ADMINISTRADOR', 'VENDEDOR'] },
    { label: 'Productos', path: '/admin/productos', icon: '📦', roles: ['ADMINISTRADOR', 'VENDEDOR'] },
    { label: 'Categorías', path: '/admin/categorias', icon: '🏷️', roles: ['ADMINISTRADOR'] },
    { label: 'Usuarios', path: '/admin/usuarios', icon: '👥', roles: ['ADMINISTRADOR'] },
    { label: 'Mi Perfil', path: '/admin/perfil', icon: '👤', roles: ['ADMINISTRADOR'] },
  ].filter((i) => i.roles.includes(rol));
  return (
    <div className="d-flex bg-light min-vh-100">
      <aside className="bg-dark text-white p-3 d-flex flex-column justify-content-between" style={{ width: '250px', minHeight: '100vh' }}>
        <div>
          <div className="px-2 mb-4"><h5 className="fw-bold text-danger fs-4 mb-1">AutoMotors</h5><small className="text-secondary d-block">{usuario?.nombre} ({rol})</small></div>
          <nav className="nav nav-pills flex-column gap-1">
            {items.map((i) => (
              <Link key={i.path} to={i.path} className={`nav-link text-white d-flex align-items-center gap-2 ${location.pathname === i.path ? 'active bg-danger fw-bold' : ''}`}>
                <span>{i.icon}</span><span>{i.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="pt-3 border-top border-secondary d-flex flex-column gap-2">
          {rol === 'ADMINISTRADOR' && <Link to="/" className="btn btn-outline-light btn-sm w-100">🏪 Ir a la Tienda</Link>}
          <button type="button" onClick={cerrarSesion} className="btn btn-danger btn-sm w-100 fw-bold">Cerrar Sesión</button>
        </div>
      </aside>
      <main className="flex-grow-1 p-4" style={{ maxWidth: '100%', margin: 0 }}>{children}</main>
    </div>
  );
};
export default AdminLayout;