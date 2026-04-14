import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);
  });

  test('bottom nav shows 4 tabs', async ({ page }) => {
    await expect(page.getByText('Сессии')).toBeVisible();
    await expect(page.getByText('Предметы')).toBeVisible();
    await expect(page.getByText('Преподы')).toBeVisible();
    await expect(page.getByText('Группа')).toBeVisible();
  });

  test('navigates to subjects page via bottom nav', async ({ page }) => {
    await page.getByRole('button', { name: 'Предметы' }).click();
    await expect(page).toHaveURL(/\/subjects/);
    await expect(page.getByRole('heading', { name: 'Предметы' })).toBeVisible();
  });

  test('navigates to teachers page via bottom nav', async ({ page }) => {
    await page.getByRole('button', { name: 'Преподы' }).click();
    await expect(page).toHaveURL(/\/teachers/);
    await expect(page.getByRole('heading', { name: 'Преподаватели' })).toBeVisible();
  });

  test('navigates to group page via bottom nav', async ({ page }) => {
    await page.getByRole('button', { name: 'Группа' }).click();
    await expect(page).toHaveURL(/\/group/);
    await expect(page.getByRole('heading', { name: 'Группа' })).toBeVisible();
  });

  test('subjects page shows subject list', async ({ page }) => {
    await page.getByRole('button', { name: 'Предметы' }).click();
    await expect(page.getByText('Математический анализ')).toBeVisible();
    await expect(page.getByText('Программирование на Python')).toBeVisible();
  });

  test('teachers page shows teacher list', async ({ page }) => {
    await page.getByRole('button', { name: 'Преподы' }).click();
    await expect(page.getByText('Белов Андрей Викторович')).toBeVisible();
    await expect(page.getByText('Кузнецова Елена Павловна')).toBeVisible();
  });

  test('group page shows students', async ({ page }) => {
    await page.getByRole('button', { name: 'Группа' }).click();
    await expect(page.getByText('Иванов Алексей Дмитриевич')).toBeVisible();
  });

  test('back button returns to previous page', async ({ page }) => {
    await page.getByText('Весенняя сессия 2026').click();
    await expect(page.getByRole('heading', { name: 'Весенняя сессия 2026' })).toBeVisible();
    await page.getByLabel('Назад').click();
    await expect(page).toHaveURL(/\/sessions$/);
  });
});
