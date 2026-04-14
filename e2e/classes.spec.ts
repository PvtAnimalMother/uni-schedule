import { test, expect } from '@playwright/test';

test.describe('Classes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);
    // Navigate to session detail
    await page.getByText('Весенняя сессия 2026').click();
    await expect(page.getByRole('heading', { name: 'Весенняя сессия 2026' })).toBeVisible();
  });

  test('shows classes in session calendar', async ({ page }) => {
    await expect(page.getByText('Математический анализ').first()).toBeVisible();
    await expect(page.getByText('Лекция').first()).toBeVisible();
  });

  test('navigates to class detail', async ({ page }) => {
    await page.getByText('Математический анализ').first().click();
    await expect(page.getByText('Кабинет: 305')).toBeVisible();
    await expect(page.getByText('09:00–10:30')).toBeVisible();
  });

  test('class detail shows cancel button', async ({ page }) => {
    await page.getByText('Математический анализ').first().click();
    await expect(page.getByRole('button', { name: 'Отменить' })).toBeVisible();
  });

  test('class detail shows notes section', async ({ page }) => {
    await page.getByText('Математический анализ').first().click();
    await expect(page.getByRole('heading', { name: 'Заметки' })).toBeVisible();
  });

  test('shows cancelled class badge', async ({ page }) => {
    // Apr 7 Дискретная математика is cancelled
    const cancelledBadges = page.getByText('Отменена');
    await expect(cancelledBadges.first()).toBeVisible();
  });
});
