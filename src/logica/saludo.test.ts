import { expect, test } from 'vitest';
import { saludoSegunHora } from './saludo';

test.each([
  [0, 'Buenas noches'],
  [5, 'Buenas noches'],
  [6, 'Buenos días'],
  [11, 'Buenos días'],
  [12, 'Buenas tardes'],
  [19, 'Buenas tardes'],
  [20, 'Buenas noches'],
  [23, 'Buenas noches'],
])('a las %i horas saluda con «%s»', (hora, esperado) => {
  expect(saludoSegunHora(hora)).toBe(esperado);
});
