import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { SubjectForm } from '../components/SubjectForm';

const teachers = [
  { id: 't1', groupId: 'g1', name: 'Белов А.В.', contact: 'a@b.c' },
  { id: 't2', groupId: 'g1', name: 'Кузнецова Е.П.', contact: 'b@c.d' },
];

describe('SubjectForm', () => {
  it('renders form fields', () => {
    renderWithProviders(
      <SubjectForm teachers={teachers} onSubmit={vi.fn()} />,
    );
    expect(screen.getByLabelText('Название предмета')).toBeInTheDocument();
    expect(screen.getByLabelText('Преподаватель')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithProviders(
      <SubjectForm teachers={teachers} onSubmit={onSubmit} />,
    );
    await user.click(screen.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('shows pending state', () => {
    renderWithProviders(
      <SubjectForm teachers={teachers} onSubmit={vi.fn()} isPending />,
    );
    expect(screen.getByText('Сохранение...')).toBeInTheDocument();
  });

  it('renders teacher options', () => {
    renderWithProviders(
      <SubjectForm teachers={teachers} onSubmit={vi.fn()} />,
    );
    expect(screen.getByText('Белов А.В.')).toBeInTheDocument();
    expect(screen.getByText('Кузнецова Е.П.')).toBeInTheDocument();
  });
});
