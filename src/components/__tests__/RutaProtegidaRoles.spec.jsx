import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import RutaProtegida from '../RutaProtegida';

let mockAuth = {};
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => mockAuth,
  rutaInicioPorRol: (rol) => (rol === 'VENDEDOR' ? '/admin/productos' : '/usuario-home'),
}));

const montar = () => render(
  <MemoryRouter initialEntries={['/admin/usuarios']}>
    <Routes>
      <Route path="/admin/usuarios" element={<RutaProtegida roles={['ADMINISTRADOR']}><div>Gestión de usuarios</div></RutaProtegida>} />
      <Route path="/admin/productos" element={<div>Vista productos vendedor</div>} />
      <Route path="/usuario-home" element={<div>Mi cuenta cliente</div>} />
    </Routes>
  </MemoryRouter>,
);

describe('RutaProtegida: restricciones por rol', () => {
  it('el VENDEDOR no entra a Usuarios y vuelve a su vista de productos', () => {
    mockAuth = { estaAutenticado: true, rol: 'VENDEDOR' };
    montar();
    expect(screen.getByText('Vista productos vendedor')).toBeInTheDocument();
    expect(screen.queryByText('Gestión de usuarios')).not.toBeInTheDocument();
  });
  it('el CLIENTE no entra al panel de administración', () => {
    mockAuth = { estaAutenticado: true, rol: 'CLIENTE' };
    montar();
    expect(screen.getByText('Mi cuenta cliente')).toBeInTheDocument();
  });
  it('muestra "verificando" mientras se valida la sesión guardada', () => {
    mockAuth = { estaAutenticado: false, rol: null, cargandoSesion: true };
    montar();
    expect(screen.getByText(/Verificando sesión/i)).toBeInTheDocument();
  });
});
