import { expect, test } from 'vitest';
import { diaDeLaSemana } from './diaDeLaSemana';

test.each([
  [14, 'domingo'],
  [15, 'lunes'],
  [16, 'martes'],
  [17, 'miércoles'],
  [18, 'jueves'],
  [19, 'viernes'],
  [20, 'sábado'],
])('el %i de enero de 2024 es «%s»', (dia, esperado) => {
  expect(diaDeLaSemana(new Date(2024, 0, dia, 12))).toBe(esperado);
});
