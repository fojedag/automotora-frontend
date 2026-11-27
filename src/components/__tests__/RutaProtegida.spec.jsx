import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import RutaProtegida from '../RutaProtegida';

let mockAuth = { estaAutenticado: false, rol: null };
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => mockAuth,
  rutaInicioPorRol: () => '/admin/productos',
}));

describe('Componente: RutaProtegida', () => {
  it('redirige a /login cuando no hay sesión activa', () => {
    mockAuth = { estaAutenticado: false, rol: null };
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/login" element={<div>Vista Login</div>} />
          <Route path="/admin" element={<RutaProtegida roles={['ADMINISTRADOR']}><div>Dashboard</div></RutaProtegida>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/Vista Login/i)).toBeInTheDocument();
  });

  it('permite el acceso cuando el rol está autorizado', () => {
    mockAuth = { estaAutenticado: true, rol: 'ADMINISTRADOR' };
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<RutaProtegida roles={['ADMINISTRADOR']}><div>Dashboard Admin</div></RutaProtegida>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/Dashboard Admin/i)).toBeInTheDocument();
  });
});
