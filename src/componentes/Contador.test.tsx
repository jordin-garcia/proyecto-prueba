import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Contador } from './Contador';

afterEach(cleanup);

function botonClics() {
  return screen.getByRole('button', { name: /Clics/ });
}

function botonReiniciar() {
  return screen.getByRole('button', { name: 'Reiniciar' }) as HTMLButtonElement;
}

test('muestra Clics: 0 al inicio y suma uno por cada clic', () => {
  render(<Contador />);
  const boton = botonClics();
  expect(boton.textContent).toBe('Clics: 0');
  fireEvent.click(boton);
  fireEvent.click(boton);
  expect(boton.textContent).toBe('Clics: 2');
});

test('Reiniciar empieza desactivado', () => {
  render(<Contador />);
  expect(botonReiniciar().disabled).toBe(true);
});

test('Reiniciar se activa tras un clic', () => {
  render(<Contador />);
  fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 1');
  expect(botonReiniciar().disabled).toBe(false);
});

test('Reiniciar vuelve a 0, se desactiva y permite contar de nuevo', () => {
  render(<Contador />);
  for (let i = 0; i < 3; i++) fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 3');
  fireEvent.click(botonReiniciar());
  expect(botonClics().textContent).toBe('Clics: 0');
  expect(botonReiniciar().disabled).toBe(true);
  fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 1');
});
