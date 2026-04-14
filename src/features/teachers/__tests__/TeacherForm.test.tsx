import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { TeacherForm } from '../components/TeacherForm';

describe('TeacherForm', () => {
  it('renders form fields', () => {
    renderWithProviders(<TeacherForm onSubmit={vi.fn()} />);
    expect(screen.getByLabelText('ФИО')).toBeInTheDocument();
    expect(screen.getByLabelText('Контакт')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<TeacherForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('submits with valid data', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<TeacherForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText('ФИО'), 'Тестовый Преподаватель');
    await user.type(screen.getByLabelText('Контакт'), 'test@uni.edu');
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        { name: 'Тестовый Преподаватель', contact: 'test@uni.edu' },
        expect.anything(),
      );
    });
  });

  it('shows pending state', () => {
    renderWithProviders(<TeacherForm onSubmit={vi.fn()} isPending />);
    expect(screen.getByText('Сохранение...')).toBeInTheDocument();
  });
});
