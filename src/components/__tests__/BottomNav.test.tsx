import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { BottomNav } from '@/components/BottomNav';
import { useAuthStore } from '@/stores/authStore';

describe('BottomNav', () => {
  it('renders nothing when not logged in', () => {
    useAuthStore.setState({ user: null, token: null });
    const { container } = renderWithProviders(<BottomNav />);
    expect(container.querySelector('nav')).not.toBeInTheDocument();
  });

  it('renders tabs when logged in', () => {
    useAuthStore.setState({
      user: {
        id: 'student-001',
        name: 'Test',
        login: 'test',
        contact: '',
        role: 'student',
        groupId: 'group-001',
      },
      token: 'test-token',
    });
    renderWithProviders(<BottomNav />, { route: '/sessions' });
    expect(screen.getByText('Сессии')).toBeInTheDocument();
    expect(screen.getByText('Предметы')).toBeInTheDocument();
    expect(screen.getByText('Преподы')).toBeInTheDocument();
    expect(screen.getByText('Группа')).toBeInTheDocument();
  });
});
