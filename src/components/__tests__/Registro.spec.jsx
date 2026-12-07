import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Registro from '../../pages/Registro';
import { authService } from '../../services/authService';
import { regionesYcomunas } from '../../utils/datosChile';

vi.mock('../../services/authService', () => ({ authService: { registro: vi.fn() } }));

const region = Object.keys(regionesYcomunas)[0];
const comuna = regionesYcomunas[region][0];

async function completar(user, run) {
  await user.type(screen.getByLabelText('RUN'), run);
  await user.type(screen.getByLabelText('Nombre'), 'Ana Soto');
  await user.type(screen.getByLabelText('Correo'), 'ana@mail.com');
  await user.type(screen.getByLabelText('Contraseña'), 'clave123');
  await user.selectOptions(screen.getByLabelText('Región'), region);
  await user.selectOptions(screen.getByLabelText('Comuna'), comuna);
}

describe('Página: Registro', () => {
  beforeEach(() => vi.clearAllMocks());

  it('muestra un mensaje junto a cada campo si se envía vacío y no llama a la API', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Registro /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: /Crear Cuenta/i }));
    expect(screen.getByText('El RUN es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El correo electrónico es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
    expect(screen.getByText('Selecciona una región.')).toBeInTheDocument();
    expect(authService.registro).not.toHaveBeenCalled();
  });

  it('rechaza un RUN con dígito verificador incorrecto', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Registro /></MemoryRouter>);
    await completar(user, '15444332-1');
    await user.click(screen.getByRole('button', { name: /Crear Cuenta/i }));
    expect(screen.getByText('El dígito verificador del RUN no es correcto.')).toBeInTheDocument();
    expect(authService.registro).not.toHaveBeenCalled();
  });

  it('envía los datos al backend cuando el formulario es válido', async () => {
    const user = userEvent.setup();
    authService.registro.mockResolvedValue({});
    render(<MemoryRouter><Registro /></MemoryRouter>);
    await completar(user, '12345678-5');
    await user.click(screen.getByRole('button', { name: /Crear Cuenta/i }));
    expect(authService.registro).toHaveBeenCalledWith({ run: '12345678-5', nombre: 'Ana Soto', correo: 'ana@mail.com', password: 'clave123', region, comuna });
    expect(await screen.findByText(/Cuenta creada/i)).toBeInTheDocument();
  });
});
