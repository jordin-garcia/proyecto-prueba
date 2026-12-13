import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test('muestra el nombre del proyecto como título principal', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('proyecto-prueba');
});

test('muestra al final un pie con el año de la fecha actual', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2042, 5, 1, 10, 0, 0));
  const { container } = render(<App />);
  const pie = screen.getByRole('contentinfo');
  expect(pie.tagName).toBe('FOOTER');
  expect(pie.textContent).toBe('© 2042');
  expect(container.lastElementChild).toBe(pie);
});

test.each([
  [9, 'Buenos días'],
  [21, 'Buenas noches'],
])('a las %i horas muestra «%s» justo después del título', (hora, esperado) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, hora, 0, 0));
  render(<App />);
  const saludo = screen.getByRole('heading', { level: 1 }).nextElementSibling;
  expect(saludo?.tagName).toBe('P');
  expect(saludo?.textContent).toBe(esperado);
  expect(screen.getByText('Proyecto creado por la factory.')).toBeTruthy();
});

test('muestra «Hoy es lunes» justo después del saludo', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 10, 0, 0));
  render(<App />);
  const dia = screen.getByRole('heading', { level: 1 }).nextElementSibling?.nextElementSibling;
  expect(dia?.tagName).toBe('P');
  expect(dia?.textContent).toBe('Hoy es lunes');
});
