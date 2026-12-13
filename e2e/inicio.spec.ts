import { expect, test } from '@playwright/test';

test('la página de inicio muestra el nombre del proyecto', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('Proyecto de prueba');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('proyecto-prueba');
});

test('la página de inicio tiene descripción para buscadores', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Proyecto de prueba de la factory',
  );
});

test('la página de inicio muestra el día de la semana', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('p').filter({ hasText: /^Hoy es / })).toHaveText(
    /^Hoy es (domingo|lunes|martes|miércoles|jueves|viernes|sábado)$/,
  );
});
