import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import GroupPage from '../pages/GroupPage';
import { useAuthStore } from '@/stores/authStore';

describe('GroupPage', () => {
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

  it('renders group page title', () => {
    renderWithProviders(<GroupPage />, { route: '/group' });
    expect(screen.getByRole('heading', { name: 'Группа' })).toBeInTheDocument();
  });

  it('loads and shows students', async () => {
    renderWithProviders(<GroupPage />, { route: '/group' });
    await waitFor(() => {
      expect(screen.getByText('Иванов Алексей Дмитриевич')).toBeInTheDocument();
    });
  });

  it('shows invite button', () => {
    renderWithProviders(<GroupPage />, { route: '/group' });
    expect(screen.getByText('Пригласить')).toBeInTheDocument();
  });
});
