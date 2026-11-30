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
