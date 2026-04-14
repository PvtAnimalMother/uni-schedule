import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import AddTeacherPage from '../pages/AddTeacherPage';
import { useAuthStore } from '@/stores/authStore';

describe('AddTeacherPage', () => {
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
    renderWithProviders(<AddTeacherPage />, { route: '/teachers/new' });
    expect(screen.getByRole('heading', { name: 'Новый преподаватель' })).toBeInTheDocument();
  });

  it('renders teacher form', () => {
    renderWithProviders(<AddTeacherPage />, { route: '/teachers/new' });
    expect(screen.getByLabelText('ФИО')).toBeInTheDocument();
    expect(screen.getByLabelText('Контакт')).toBeInTheDocument();
  });
});
