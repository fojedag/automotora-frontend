import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Login from '../../pages/Login';

const mockIniciarSesion = vi.fn();
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ iniciarSesion: mockIniciarSesion }),
  rutaInicioPorRol: (rol) => (rol === 'ADMINISTRADOR' ? '/admin' : '/usuario-home'),
}));

describe('Página: Login', () => {
  beforeEach(() => vi.clearAllMocks());

  it('muestra errores de validación si se envía vacío', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Login /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: /Ingresar/i }));
    expect(screen.getByText(/El correo electrónico es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/La contraseña es obligatoria/i)).toBeInTheDocument();
  });

  it('llama a iniciarSesion con correo y contraseña válidos', async () => {
    const user = userEvent.setup();
    mockIniciarSesion.mockResolvedValue({ rol: 'ADMINISTRADOR' });
    render(<MemoryRouter><Login /></MemoryRouter>);

    await user.type(screen.getByLabelText(/Correo Electrónico/i), 'admin@duoc.cl');
    await user.type(screen.getByLabelText(/Contraseña/i), 'admin123');
    await user.click(screen.getByRole('button', { name: /Ingresar/i }));

    expect(mockIniciarSesion).toHaveBeenCalledWith('admin@duoc.cl', 'admin123');
  });
});
