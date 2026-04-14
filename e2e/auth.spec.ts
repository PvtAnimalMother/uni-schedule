import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('shows login page', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'UniSchedule' })).toBeVisible();
    await expect(page.getByLabelText('Логин')).toBeVisible();
    await expect(page.getByLabelText('Пароль')).toBeVisible();
  });

  test('shows validation errors on empty submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page.getByText('Минимум 3 символа')).toBeVisible();
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await page.getByLabelText('Логин').fill('wronguser');
    await page.getByLabelText('Пароль').fill('wrongpass');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page.getByText('Неверный логин или пароль')).toBeVisible();
  });

  test('logs in successfully as student', async ({ page }) => {
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);
    await expect(page.getByRole('heading', { name: 'Сессии' })).toBeVisible();
  });

  test('logs in as admin and sees admin page', async ({ page }) => {
    await page.getByLabelText('Логин').fill('admin');
    await page.getByLabelText('Пароль').fill('admin123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/admin/);
    await expect(
      page.getByRole('heading', { name: 'Администрирование' }),
    ).toBeVisible();
  });

  test('redirects unauthenticated user to login', async ({ page }) => {
    await page.goto('/sessions');
    await expect(page).toHaveURL(/\/login/);
  });

  test('logs out successfully', async ({ page }) => {
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);

    await page.getByTitle('Выйти').click();
    await expect(page).toHaveURL(/\/login/);
  });
});
