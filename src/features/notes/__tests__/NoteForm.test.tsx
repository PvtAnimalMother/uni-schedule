import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { NoteForm } from '../components/NoteForm';

describe('NoteForm', () => {
  it('renders form fields', () => {
    renderWithProviders(<NoteForm onSubmit={vi.fn()} />);
    expect(screen.getByPlaceholderText('Добавить заметку...')).toBeInTheDocument();
    expect(screen.getByLabelText('Дедлайн (опционально)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить заметку' })).toBeInTheDocument();
  });

  it('submits with valid text', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<NoteForm onSubmit={onSubmit} />);
    await user.type(screen.getByPlaceholderText('Добавить заметку...'), 'Тестовая заметка');
    await user.click(screen.getByRole('button', { name: 'Добавить заметку' }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });

  it('shows pending state', () => {
    renderWithProviders(<NoteForm onSubmit={vi.fn()} isPending />);
    expect(screen.getByText('Добавление...')).toBeInTheDocument();
  });
});
