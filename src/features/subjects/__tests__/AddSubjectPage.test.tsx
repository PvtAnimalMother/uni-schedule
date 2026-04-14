import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import AddSubjectPage from '../pages/AddSubjectPage';
import { useAuthStore } from '@/stores/authStore';

describe('AddSubjectPage', () => {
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

  it('renders page title after loading', async () => {
    renderWithProviders(<AddSubjectPage />, { route: '/subjects/new' });
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Новый предмет' })).toBeInTheDocument();
    });
  });

  it('shows form after loading teachers', async () => {
    renderWithProviders(<AddSubjectPage />, { route: '/subjects/new' });
    await waitFor(() => {
      expect(screen.getByLabelText('Название предмета')).toBeInTheDocument();
    });
  });

  it('shows teacher options from API', async () => {
    renderWithProviders(<AddSubjectPage />, { route: '/subjects/new' });
    await waitFor(() => {
      expect(screen.getByText('Белов Андрей Викторович')).toBeInTheDocument();
    });
  });
});
