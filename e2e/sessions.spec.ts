import { test, expect } from '@playwright/test';

test.describe('Sessions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);
  });

  test('displays session list', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Сессии' })).toBeVisible();
    await expect(page.getByText('Весенняя сессия 2026')).toBeVisible();
  });

  test('navigates to session detail with calendar', async ({ page }) => {
    await page.getByText('Весенняя сессия 2026').click();
    await expect(page.getByRole('heading', { name: 'Весенняя сессия 2026' })).toBeVisible();
    // Calendar shows dates formatted as "1 апреля"
    await expect(page.getByText('1 апреля')).toBeVisible();
  });

  test('session detail shows classes', async ({ page }) => {
    await page.getByText('Весенняя сессия 2026').click();
    // Apr 1 has Математический анализ
    await expect(page.getByText('Математический анализ').first()).toBeVisible();
  });

  test('creates a new session', async ({ page }) => {
    await page.getByText('Создать').click();
    await expect(page).toHaveURL(/\/sessions\/new/);

    await page.getByLabelText('Название сессии').fill('Осенняя сессия 2026');
    await page.getByLabelText('Дата начала').fill('2026-10-01');
    await page.getByLabelText('Дата окончания').fill('2026-10-25');
    await page.getByRole('button', { name: 'Сохранить' }).click();

    await expect(page).toHaveURL(/\/sessions$/);
    await expect(page.getByText('Осенняя сессия 2026')).toBeVisible();
  });
});
