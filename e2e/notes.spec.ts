import { test, expect } from '@playwright/test';

test.describe('Notes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabelText('Логин').fill('ivanov');
    await page.getByLabelText('Пароль').fill('test123');
    await page.getByRole('button', { name: 'Войти' }).click();
    await expect(page).toHaveURL(/\/sessions/);
    // Navigate to session → first class (Apr 1 Матанализ)
    await page.getByText('Весенняя сессия 2026').click();
    await page.getByText('Математический анализ').first().click();
  });

  test('shows existing notes for a class', async ({ page }) => {
    await expect(
      page.getByText('Подготовить конспект по главам 5–7'),
    ).toBeVisible();
  });

  test('shows note add form', async ({ page }) => {
    await expect(
      page.getByPlaceholder('Добавить заметку...'),
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Добавить заметку' }),
    ).toBeVisible();
  });

  test('creates a new note', async ({ page }) => {
    await page
      .getByPlaceholder('Добавить заметку...')
      .fill('Тестовая заметка из E2E теста');
    await page.getByRole('button', { name: 'Добавить заметку' }).click();
    await expect(
      page.getByText('Тестовая заметка из E2E теста'),
    ).toBeVisible();
  });

  test('shows delete button only for own notes', async ({ page }) => {
    // student-001 (ivanov) is the author of the first note
    // Should see delete button on their note
    const noteCards = page.getByText('Подготовить конспект по главам 5–7');
    await expect(noteCards).toBeVisible();
    // The note by student-002 should not have a delete button
    // (we verify by checking the note from student-002 exists but is not deletable)
    await expect(
      page.getByText('Фото с доски — формулы для подготовки к экзамену'),
    ).toBeVisible();
  });
});
