import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import Carrito from '../../pages/Carrito';

const ITEMS = [
  { id: 1, imagen: 'img/civic.jpg', categoria: 'Sedán', titulo: 'Honda Civic Sport', precio: 20000000, cantidad: 2 },
  { id: 2, imagen: 'img/cx5.jpg', categoria: 'SUV', titulo: 'Mazda CX-5', precio: 25000000, cantidad: 1 },
];

const montar = () => render(
  <MemoryRouter initialEntries={['/carrito']}>
    <Routes>
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/pago" element={<div>Pantalla de pago</div>} />
    </Routes>
  </MemoryRouter>,
);

describe('Página: Carrito', () => {
  beforeEach(() => localStorage.clear());

  it('muestra los vehículos guardados y calcula el total', async () => {
    localStorage.setItem('carrito', JSON.stringify(ITEMS));
    montar();
    expect(await screen.findByText('Honda Civic Sport')).toBeInTheDocument();
    expect(screen.getByText('Mazda CX-5')).toBeInTheDocument();
    expect(screen.getByText(/Total: .*65\.000\.000/)).toBeInTheDocument();
  });

  it('quitar un vehículo actualiza la lista, el total y el almacenamiento', async () => {
    const user = userEvent.setup();
    localStorage.setItem('carrito', JSON.stringify(ITEMS));
    montar();
    await screen.findByText('Honda Civic Sport');
    await user.click(screen.getAllByRole('button', { name: 'X' })[0]);
    expect(screen.queryByText('Honda Civic Sport')).not.toBeInTheDocument();
    expect(screen.getByText(/Total: .*25\.000\.000/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('carrito'))).toHaveLength(1);
  });

  it('con el carrito vacío ofrece ver el catálogo y no muestra el botón de pago', () => {
    montar();
    expect(screen.getByRole('link', { name: /Ver Catálogo/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Ir a Pagar/i })).not.toBeInTheDocument();
  });

  it('«Ir a Pagar» lleva a la pantalla de pago', async () => {
    const user = userEvent.setup();
    localStorage.setItem('carrito', JSON.stringify(ITEMS));
    montar();
    await user.click(await screen.findByRole('button', { name: /Ir a Pagar/i }));
    expect(screen.getByText('Pantalla de pago')).toBeInTheDocument();
  });
});
