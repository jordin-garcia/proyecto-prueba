import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Pie } from './Pie';

afterEach(cleanup);

test.each([
  [new Date(2031, 4, 10), '© 2031'],
  [new Date(1999, 0, 1), '© 1999'],
])('muestra el año de la fecha recibida', (fecha, esperado) => {
  render(<Pie fecha={fecha} />);
  const pies = screen.getAllByRole('contentinfo');
  expect(pies).toHaveLength(1);
  expect(pies[0]?.textContent).toBe(esperado);
});
