import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from '../../context/AuthContext';
import { usuarioService } from '../../services/usuarioService';
import { authService } from '../../services/authService';

vi.mock('../../services/usuarioService', () => ({ usuarioService: { obtenerPerfil: vi.fn() } }));
vi.mock('../../services/authService', () => ({ authService: { login: vi.fn() } }));

function Sonda() {
  const { estaAutenticado, usuario, cargandoSesion, iniciarSesion } = useAuth();
  return (
    <div>
      <span>{cargandoSesion ? 'verificando' : estaAutenticado ? `sesion:${usuario.nombre}` : 'sin-sesion'}</span>
      <button type="button" onClick={() => iniciarSesion('a@duoc.cl', 'x')}>entrar</button>
    </div>
  );
}
const montar = () => render(<MemoryRouter><AuthProvider><Sonda /></AuthProvider></MemoryRouter>);

describe('AuthContext: gestión de sesión', () => {
  beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });

  it('restaura la sesión al recargar la página (F5) y la valida contra el backend', async () => {
    localStorage.setItem('token', 't'); localStorage.setItem('refreshToken', 'r');
    localStorage.setItem('usuario', JSON.stringify({ nombre: 'Antiguo', rol: 'CLIENTE' }));
    usuarioService.obtenerPerfil.mockResolvedValue({ nombre: 'Actualizado', rol: 'CLIENTE' });
    montar();
    expect(await screen.findByText('sesion:Actualizado')).toBeInTheDocument();
    expect(usuarioService.obtenerPerfil).toHaveBeenCalled();
  });

  it('sin token no hay sesión y no se consulta al backend', () => {
    montar();
    expect(screen.getByText('sin-sesion')).toBeInTheDocument();
    expect(usuarioService.obtenerPerfil).not.toHaveBeenCalled();
  });

  it('al iniciar sesión guarda access token, refresh token y usuario', async () => {
    authService.login.mockResolvedValue({ token: 'acc1', refreshToken: 'ref1', usuario: { nombre: 'Ana', rol: 'VENDEDOR' } });
    montar();
    await userEvent.setup().click(screen.getByRole('button', { name: /entrar/i }));
    expect(await screen.findByText('sesion:Ana')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBe('acc1');
    expect(localStorage.getItem('refreshToken')).toBe('ref1');
    expect(JSON.parse(localStorage.getItem('usuario')).rol).toBe('VENDEDOR');
  });
});
