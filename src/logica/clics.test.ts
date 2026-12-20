import { expect, test } from 'vitest';
import { fraseDeClics } from './clics';

test.each([
  [0, 'Todavía no has hecho clic'],
  [1, 'Has hecho 1 clic'],
  [2, 'Has hecho 2 clics'],
])('con %i clics dice «%s»', (clics, esperado) => {
  expect(fraseDeClics(clics)).toBe(esperado);
});
