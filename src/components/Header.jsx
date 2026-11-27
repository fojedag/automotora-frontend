import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth, rutaInicioPorRol } from '../context/AuthContext';
const Header = () => {
  const [totalItems, setTotalItems] = useState(0);
  const { usuario, rol, estaAutenticado, cerrarSesion } = useAuth();
  const location = useLocation();
  const calc = () => { try { const c = JSON.parse(localStorage.getItem('carrito') || '[]'); setTotalItems(Array.isArray(c) ? c.reduce((a, i) => a + (i.cantidad || 1), 0) : 0); } catch { setTotalItems(0); } };
  useEffect(() => { calc(); window.addEventListener('cartUpdated', calc); return () => window.removeEventListener('cartUpdated', calc); }, []);
  if (location.pathname.startsWith('/admin')) return null;
  const esStaff = rol === 'ADMINISTRADOR' || rol === 'VENDEDOR';
  return (
    <header className="site-header shadow-sm">
      <div className="header-contenido">
        <Link className="logo" to="/"><h2>🚗 AutoMotors</h2></Link>
        <nav className="main-nav">
          <Link to="/" className={location.pathname === '/' ? 'activo' : ''}>Inicio</Link>
          <Link to="/categorias" className={location.pathname === '/categorias' ? 'activo' : ''}>Categorías</Link>
          <Link to="/ofertas" className={location.pathname === '/ofertas' ? 'activo' : ''}>Ofertas</Link>
          <Link to="/blogs" className={location.pathname === '/blogs' ? 'activo' : ''}>Blog</Link>
          <Link to="/contacto" className={location.pathname === '/contacto' ? 'activo' : ''}>Contacto</Link>
          {estaAutenticado && rol === 'CLIENTE' && <Link to="/usuario-home">Mi Cuenta</Link>}
          {estaAutenticado && esStaff && <Link to={rutaInicioPorRol(rol)} className="text-warning fw-bold">Panel {rol === 'ADMINISTRADOR' ? 'Admin' : 'Vendedor'}</Link>}
        </nav>
        <div className="auth-cart">
          <Link to="/carrito" className="enlace-carrito">🛒 Carrito <span className="cart-badge">{totalItems}</span></Link>
          {estaAutenticado ? (<><span className="bienvenida-usuario">Hola, {usuario.nombre}</span><button type="button" onClick={cerrarSesion} className="btn-cerrar-sesion">Salir</button></>) : (<><Link to="/login" className="btn-login">Ingresar</Link><Link to="/registro" className="enlace-carrito">Registro</Link></>)}
        </div>
      </div>
    </header>
  );
};
export default Header;