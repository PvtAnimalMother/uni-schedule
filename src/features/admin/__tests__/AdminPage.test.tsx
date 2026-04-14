import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import AdminPage from '../pages/AdminPage';
import { useAuthStore } from '@/stores/authStore';

describe('AdminPage', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: {
        id: 'admin-001',
        name: 'Администратор системы',
        login: 'admin',
        contact: 'admin@uni.edu',
        role: 'admin',
        groupId: '',
      },
      token: btoa(JSON.stringify({ userId: 'admin-001', secret: 'mock-jwt-secret' })),
    });
  });

  it('renders admin page title', () => {
    renderWithProviders(<AdminPage />, { route: '/admin' });
    expect(screen.getByRole('heading', { name: 'Администрирование' })).toBeInTheDocument();
  });

  it('shows group form', () => {
    renderWithProviders(<AdminPage />, { route: '/admin' });
    expect(screen.getByLabelText('Название группы')).toBeInTheDocument();
  });

  it('loads and shows groups', async () => {
    renderWithProviders(<AdminPage />, { route: '/admin' });
    await waitFor(() => {
      expect(screen.getByText('ИС-21')).toBeInTheDocument();
    });
  });

  it('shows logout button', () => {
    renderWithProviders(<AdminPage />, { route: '/admin' });
    expect(screen.getByText('Выйти')).toBeInTheDocument();
  });
});
