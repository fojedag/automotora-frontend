import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import UserProfile from '../UserProfile';
import { usuarioService } from '../../services/usuarioService';

vi.mock('../../services/usuarioService', () => ({
  usuarioService: {
    obtenerPerfil: vi.fn(),
    actualizarPerfil: vi.fn(),
  },
}));

describe('Componente: UserProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Renderizado inicial y carga de datos', () => {
    it('debería mostrar un indicador de carga al inicio', () => {
      usuarioService.obtenerPerfil.mockReturnValue(new Promise(() => {}));
      render(<UserProfile />);
      expect(screen.getByText(/Cargando perfil/i)).toBeInTheDocument();
    });

    it('debería mostrar los datos del usuario tras una llamada exitosa a la API', async () => {
      usuarioService.obtenerPerfil.mockResolvedValue({
        id: 1,
        nombre: 'Sebai Administrador',
        correo: 'admin@duoc.cl',
        rol: 'ADMINISTRADOR',
      });

      render(<UserProfile />);

      expect(await screen.findByText(/Sebai Administrador/i)).toBeInTheDocument();
      expect(screen.getByText(/admin@duoc.cl/i)).toBeInTheDocument();
    });
  });

  describe('Casos límite y manejo de errores', () => {
    it('debería mostrar un mensaje de error cuando la API falla al cargar los datos', async () => {
      usuarioService.obtenerPerfil.mockRejectedValue(new Error('Network Error'));

      render(<UserProfile />);

      const alerta = await screen.findByRole('alert');
      expect(alerta).toHaveTextContent(/Error al cargar la información del usuario/i);
    });

    it('debería manejar una respuesta nula o incompleta de manera segura (fallback)', async () => {
      usuarioService.obtenerPerfil.mockResolvedValue(null);

      render(<UserProfile />);

      expect(await screen.findByText(/Sin correo/i)).toBeInTheDocument();
      expect(screen.getByText('Usuario', { selector: 'p' })).toBeInTheDocument();
    });
  });

  describe('Interacción del usuario', () => {
    it('debería actualizar el valor del input al escribir un nuevo nombre', async () => {
      const user = userEvent.setup();
      usuarioService.obtenerPerfil.mockResolvedValue({
        id: 1,
        nombre: 'Juan Pérez',
        correo: 'cliente@duoc.cl',
        rol: 'CLIENTE',
      });

      render(<UserProfile />);

      await user.click(await screen.findByRole('button', { name: /Editar/i }));
      const inputNombre = screen.getByLabelText(/Nombre/i);
      await user.clear(inputNombre);
      await user.type(inputNombre, 'Juan Editado');

      expect(inputNombre).toHaveValue('Juan Editado');
    });

    it('debería llamar a usuarioService.actualizarPerfil al enviar el formulario con éxito', async () => {
      const user = userEvent.setup();
      usuarioService.obtenerPerfil.mockResolvedValue({
        id: 1,
        nombre: 'Juan Pérez',
        correo: 'cliente@duoc.cl',
        rol: 'CLIENTE',
      });
      usuarioService.actualizarPerfil.mockResolvedValue({
        id: 1,
        nombre: 'Juan Editado',
        correo: 'cliente@duoc.cl',
        rol: 'CLIENTE',
      });

      render(<UserProfile />);

      await user.click(await screen.findByRole('button', { name: /Editar/i }));
      const inputNombre = screen.getByLabelText(/Nombre/i);
      await user.clear(inputNombre);
      await user.type(inputNombre, 'Juan Editado');
      await user.click(screen.getByRole('button', { name: /Guardar/i }));

      await waitFor(() => {
        expect(usuarioService.actualizarPerfil).toHaveBeenCalledWith({
          nombre: 'Juan Editado',
        });
      });
      expect(await screen.findByText(/Datos actualizados correctamente/i)).toBeInTheDocument();
    });

    it('debería prevenir envíos repetidos del formulario mientras la petición está en curso', async () => {
      const user = userEvent.setup();
      usuarioService.obtenerPerfil.mockResolvedValue({
        id: 1,
        nombre: 'Juan Pérez',
        correo: 'cliente@duoc.cl',
        rol: 'CLIENTE',
      });
      usuarioService.actualizarPerfil.mockReturnValue(new Promise(() => {}));

      render(<UserProfile />);

      await user.click(await screen.findByRole('button', { name: /Editar/i }));
      const btnGuardar = screen.getByRole('button', { name: /Guardar/i });
      await user.click(btnGuardar);

      const btnGuardando = screen.getByRole('button', { name: /Guardando/i });
      expect(btnGuardando).toBeDisabled();
      expect(usuarioService.actualizarPerfil).toHaveBeenCalledTimes(1);
    });
  });
});
