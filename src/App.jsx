import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RutaProtegida from './components/RutaProtegida';
import Home from './pages/Home'; import Categorias from './pages/Categorias'; import Ofertas from './pages/Ofertas';
import Blogs from './pages/Blogs'; import DetalleBlog from './pages/DetalleBlog'; import Contacto from './pages/Contacto';
import Login from './pages/Login'; import Registro from './pages/Registro'; import Carrito from './pages/Carrito';
import Pago from './pages/Pago'; import PagoExitoso from './pages/PagoExitoso'; import PagoFallido from './pages/PagoFallido';
import UserHome from './pages/UserHome'; import DetalleProducto from './pages/DetalleProducto';
import AdminHome from './pages/admin/AdminHome'; import AdminProductos from './pages/admin/AdminProductos';
import AdminUsuarios from './pages/admin/AdminUsuarios'; import AdminCategorias from './pages/admin/AdminCategorias';
import AdminOrdenes from './pages/admin/AdminOrdenes'; import AdminPerfil from './pages/admin/AdminPerfil';
export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/categorias" element={<Categorias />} /><Route path="/ofertas" element={<Ofertas />} />
        <Route path="/blogs" element={<Blogs />} /><Route path="/blog/:id" element={<DetalleBlog />} /><Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} /><Route path="/registro" element={<Registro />} /><Route path="/carrito" element={<Carrito />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/pago" element={<RutaProtegida roles={['CLIENTE', 'ADMINISTRADOR']}><Pago /></RutaProtegida>} />
        <Route path="/pago-exitoso" element={<RutaProtegida roles={['CLIENTE', 'ADMINISTRADOR']}><PagoExitoso /></RutaProtegida>} />
        <Route path="/pago-fallido" element={<RutaProtegida roles={['CLIENTE', 'ADMINISTRADOR']}><PagoFallido /></RutaProtegida>} />
        <Route path="/usuario-home" element={<RutaProtegida roles={['CLIENTE', 'ADMINISTRADOR']}><UserHome /></RutaProtegida>} />
        <Route path="/admin" element={<RutaProtegida roles={['ADMINISTRADOR']}><AdminHome /></RutaProtegida>} />
        <Route path="/admin/productos" element={<RutaProtegida roles={['ADMINISTRADOR', 'VENDEDOR']}><AdminProductos /></RutaProtegida>} />
        <Route path="/admin/ordenes" element={<RutaProtegida roles={['ADMINISTRADOR', 'VENDEDOR']}><AdminOrdenes /></RutaProtegida>} />
        <Route path="/admin/categorias" element={<RutaProtegida roles={['ADMINISTRADOR']}><AdminCategorias /></RutaProtegida>} />
        <Route path="/admin/usuarios" element={<RutaProtegida roles={['ADMINISTRADOR']}><AdminUsuarios /></RutaProtegida>} />
        <Route path="/admin/perfil" element={<RutaProtegida roles={['ADMINISTRADOR']}><AdminPerfil /></RutaProtegida>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}