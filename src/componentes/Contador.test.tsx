import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Contador } from './Contador';

afterEach(cleanup);

test('muestra Clics: 0 al inicio y suma uno por cada clic', () => {
  render(<Contador />);
  const boton = screen.getByRole('button');
  expect(boton.textContent).toBe('Clics: 0');
  fireEvent.click(boton);
  fireEvent.click(boton);
  expect(boton.textContent).toBe('Clics: 2');
});
