import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import SubjectsPage from '../pages/SubjectsPage';
import { useAuthStore } from '@/stores/authStore';

describe('SubjectsPage', () => {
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
    renderWithProviders(<SubjectsPage />, { route: '/subjects' });
    expect(screen.getByRole('heading', { name: 'Предметы' })).toBeInTheDocument();
  });

  it('loads and shows subjects', async () => {
    renderWithProviders(<SubjectsPage />, { route: '/subjects' });
    await waitFor(() => {
      expect(screen.getByText('Математический анализ')).toBeInTheDocument();
    });
  });

  it('shows create button', () => {
    renderWithProviders(<SubjectsPage />, { route: '/subjects' });
    expect(screen.getByText('Создать')).toBeInTheDocument();
  });
});
