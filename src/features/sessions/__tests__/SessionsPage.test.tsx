import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import SessionsPage from '../pages/SessionsPage';
import { useAuthStore } from '@/stores/authStore';

describe('SessionsPage', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: {
        id: 'student-001',
        name: 'Иванов Алексей',
        login: 'ivanov',
        contact: '',
        role: 'student',
        groupId: 'group-001',
      },
      token: btoa(JSON.stringify({ userId: 'student-001', secret: 'mock-jwt-secret' })),
    });
  });

  it('renders sessions page with title', async () => {
    renderWithProviders(<SessionsPage />, { route: '/sessions' });
    expect(screen.getByRole('heading', { name: 'Сессии' })).toBeInTheDocument();
  });

  it('loads and shows session cards', async () => {
    renderWithProviders(<SessionsPage />, { route: '/sessions' });
    await waitFor(() => {
      expect(screen.getByText('Весенняя сессия 2026')).toBeInTheDocument();
    });
  });

  it('shows create button', () => {
    renderWithProviders(<SessionsPage />, { route: '/sessions' });
    expect(screen.getByText('Создать')).toBeInTheDocument();
  });
});
