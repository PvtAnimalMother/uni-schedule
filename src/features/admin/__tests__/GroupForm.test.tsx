import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { GroupForm } from '../components/GroupForm';

describe('GroupForm', () => {
  it('renders form fields', () => {
    renderWithProviders(<GroupForm onSubmit={vi.fn()} />);
    expect(screen.getByLabelText('Название группы')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Создать' })).toBeInTheDocument();
  });

  it('submits with valid data', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(<GroupForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText('Название группы'), 'ИС-23');
    await user.click(screen.getByRole('button', { name: 'Создать' }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ name: 'ИС-23' });
    });
  });

  it('shows pending state', () => {
    renderWithProviders(<GroupForm onSubmit={vi.fn()} isPending />);
    expect(screen.getByText('Создание...')).toBeInTheDocument();
  });
});
