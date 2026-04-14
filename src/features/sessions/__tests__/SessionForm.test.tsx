import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { SessionForm } from '../components/SessionForm';

describe('SessionForm', () => {
  it('renders form fields', () => {
    renderWithProviders(<SessionForm onSubmit={vi.fn()} />);
    expect(screen.getByLabelText('Название сессии')).toBeInTheDocument();
    expect(screen.getByLabelText('Дата начала')).toBeInTheDocument();
    expect(screen.getByLabelText('Дата окончания')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<SessionForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('shows pending state', () => {
    renderWithProviders(<SessionForm onSubmit={vi.fn()} isPending />);
    expect(screen.getByText('Сохранение...')).toBeInTheDocument();
  });

  it('submits with valid data', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<SessionForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText('Название сессии'), 'Тестовая сессия');
    await user.type(screen.getByLabelText('Дата начала'), '2026-05-01');
    await user.type(screen.getByLabelText('Дата окончания'), '2026-05-25');
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });
});
