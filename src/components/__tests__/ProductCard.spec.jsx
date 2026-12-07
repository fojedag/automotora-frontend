import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProductCard from '../ProductCard';

const montar = (props = {}) => render(
  <MemoryRouter>
    <ProductCard id={5} imagen="img/civic.jpg" categoria="Sedán" titulo="Honda Civic Sport" precio={20490000} precioAnterior={22000000} stock={8} esOferta {...props} />
  </MemoryRouter>,
);

describe('Componente: ProductCard', () => {
  beforeEach(() => localStorage.clear());

  it('muestra título, categoría, precio de oferta, precio anterior, stock y la insignia de oferta', () => {
    montar();
    expect(screen.getByRole('heading', { name: 'Honda Civic Sport' })).toBeInTheDocument();
    expect(screen.getByText('Sedán')).toBeInTheDocument();
    expect(screen.getByText(/20\.490\.000/)).toBeInTheDocument();
    expect(screen.getByText(/22\.000\.000/)).toBeInTheDocument();
    expect(screen.getByText('Stock: 8')).toBeInTheDocument();
    expect(screen.getByText(/Oferta/)).toBeInTheDocument();
  });

  it('«+ Carrito» guarda el vehículo, suma la cantidad y avisa al resto de la página', async () => {
    const user = userEvent.setup();
    const aviso = vi.fn();
    window.addEventListener('cartUpdated', aviso);
    montar();
    await user.click(screen.getByRole('button', { name: /\+ Carrito/ }));
    let guardado = JSON.parse(localStorage.getItem('carrito'));
    expect(guardado).toHaveLength(1);
    expect(guardado[0]).toMatchObject({ id: 5, titulo: 'Honda Civic Sport', precio: 20490000, cantidad: 1 });
    await user.click(screen.getByRole('button', { name: /\+ Carrito/ }));
    guardado = JSON.parse(localStorage.getItem('carrito'));
    expect(guardado).toHaveLength(1);
    expect(guardado[0].cantidad).toBe(2);
    expect(aviso).toHaveBeenCalledTimes(2);
    window.removeEventListener('cartUpdated', aviso);
  });

  it('sin stock el botón queda deshabilitado y no agrega nada', async () => {
    const user = userEvent.setup();
    montar({ stock: 0 });
    const boton = screen.getByRole('button', { name: 'Agotado' });
    expect(boton).toBeDisabled();
    expect(screen.getByText('Sin stock')).toBeInTheDocument();
    await user.click(boton);
    expect(localStorage.getItem('carrito')).toBeNull();
  });
});
