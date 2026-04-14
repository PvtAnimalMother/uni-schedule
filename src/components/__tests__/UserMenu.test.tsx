import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { UserMenu } from '../UserMenu';
import { useAuthStore } from '@/stores/authStore';

describe('UserMenu', () => {
  it('renders nothing when no user', () => {
    useAuthStore.setState({ user: null, token: null });
    const { container } = renderWithProviders(<UserMenu />);
    expect(container.firstChild).toBeNull();
  });

  it('renders user name and logout button when logged in', () => {
    useAuthStore.setState({
      user: {
        id: 'student-001',
        name: 'Иванов Алексей',
        login: 'ivanov',
        contact: '',
        role: 'student',
        groupId: 'group-001',
      },
      token: 'test-token',
    });
    renderWithProviders(<UserMenu />);
    expect(screen.getByTitle('Выйти')).toBeInTheDocument();
  });
});
