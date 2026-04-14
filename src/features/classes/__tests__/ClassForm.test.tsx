import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { ClassForm } from '../components/ClassForm';

const subjects = [
  { id: 's1', groupId: 'g1', teacherId: 't1', name: 'Математика' },
  { id: 's2', groupId: 'g1', teacherId: 't2', name: 'Физика' },
];

describe('ClassForm', () => {
  it('renders all form fields', () => {
    renderWithProviders(<ClassForm subjects={subjects} onSubmit={vi.fn()} />);
    expect(screen.getByLabelText('Предмет')).toBeInTheDocument();
    expect(screen.getByLabelText('Дата')).toBeInTheDocument();
    expect(screen.getByLabelText('Начало')).toBeInTheDocument();
    expect(screen.getByLabelText('Окончание')).toBeInTheDocument();
    expect(screen.getByLabelText('Кабинет')).toBeInTheDocument();
    expect(screen.getByLabelText('Тип')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument();
  });

  it('shows subject options', () => {
    renderWithProviders(<ClassForm subjects={subjects} onSubmit={vi.fn()} />);
    expect(screen.getByText('Математика')).toBeInTheDocument();
    expect(screen.getByText('Физика')).toBeInTheDocument();
  });

  it('shows type options', () => {
    renderWithProviders(<ClassForm subjects={subjects} onSubmit={vi.fn()} />);
    expect(screen.getByText('Лекция')).toBeInTheDocument();
  });

  it('shows pending state', () => {
    renderWithProviders(
      <ClassForm subjects={subjects} onSubmit={vi.fn()} isPending />,
    );
    expect(screen.getByText('Сохранение...')).toBeInTheDocument();
  });
});
