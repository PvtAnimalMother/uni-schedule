import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { InviteModal } from '../components/InviteModal';
import { useAuthStore } from '@/stores/authStore';

describe('InviteModal', () => {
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

  it('renders when open', () => {
    renderWithProviders(<InviteModal open onClose={vi.fn()} />);
    expect(screen.getByText('Пригласить студента')).toBeInTheDocument();
  });

  it('shows name input and create button', () => {
    renderWithProviders(<InviteModal open onClose={vi.fn()} />);
    expect(screen.getByLabelText('Имя студента')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Создать ссылку' })).toBeInTheDocument();
  });

  it('disables button when name is empty', () => {
    renderWithProviders(<InviteModal open onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Создать ссылку' })).toBeDisabled();
  });

  it('enables button when name is entered', async () => {
    const { user } = renderWithProviders(<InviteModal open onClose={vi.fn()} />);
    await user.type(screen.getByLabelText('Имя студента'), 'Тестов Тест');
    expect(screen.getByRole('button', { name: 'Создать ссылку' })).not.toBeDisabled();
  });

  it('creates invite and shows link', async () => {
    const { user } = renderWithProviders(<InviteModal open onClose={vi.fn()} />);
    await user.type(screen.getByLabelText('Имя студента'), 'Тестов Тест');
    await user.click(screen.getByRole('button', { name: 'Создать ссылку' }));
    await waitFor(() => {
      expect(screen.getByText(/Ссылка для/)).toBeInTheDocument();
      expect(screen.getByText('Тестов Тест')).toBeInTheDocument();
    });
  });

  it('does not render when closed', () => {
    renderWithProviders(<InviteModal open={false} onClose={vi.fn()} />);
    expect(screen.queryByText('Пригласить студента')).not.toBeInTheDocument();
  });
});
