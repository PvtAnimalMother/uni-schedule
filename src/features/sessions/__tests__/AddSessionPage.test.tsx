import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import AddSessionPage from '../pages/AddSessionPage';
import { useAuthStore } from '@/stores/authStore';

describe('AddSessionPage', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: {
        id: 'student-001',
        name: 'Иванов',
        login: 'ivanov',
        contact: '',
        role: 'student',
        groupId: 'group-001',
      },
      token: btoa(JSON.stringify({ userId: 'student-001', secret: 'mock-jwt-secret' })),
    });
  });

  it('renders page title', () => {
    renderWithProviders(<AddSessionPage />, { route: '/sessions/new' });
    expect(screen.getByRole('heading', { name: 'Новая сессия' })).toBeInTheDocument();
  });

  it('renders session form', () => {
    renderWithProviders(<AddSessionPage />, { route: '/sessions/new' });
    expect(screen.getByLabelText('Название сессии')).toBeInTheDocument();
    expect(screen.getByLabelText('Дата начала')).toBeInTheDocument();
    expect(screen.getByLabelText('Дата окончания')).toBeInTheDocument();
  });
});
