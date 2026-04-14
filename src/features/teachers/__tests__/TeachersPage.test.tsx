import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import TeachersPage from '../pages/TeachersPage';
import { useAuthStore } from '@/stores/authStore';

describe('TeachersPage', () => {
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
    renderWithProviders(<TeachersPage />, { route: '/teachers' });
    expect(screen.getByRole('heading', { name: 'Преподаватели' })).toBeInTheDocument();
  });

  it('loads and shows teachers', async () => {
    renderWithProviders(<TeachersPage />, { route: '/teachers' });
    await waitFor(() => {
      expect(screen.getByText('Белов Андрей Викторович')).toBeInTheDocument();
    });
  });

  it('shows add button', () => {
    renderWithProviders(<TeachersPage />, { route: '/teachers' });
    expect(screen.getByText('Добавить')).toBeInTheDocument();
  });
});
