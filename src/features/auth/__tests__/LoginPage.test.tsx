import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { LoginForm } from '../components/LoginForm';
import userEvent from '@testing-library/user-event';
import { useAuthStore } from '@/stores/authStore';

describe('LoginForm', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null });
  });

  it('renders login form', () => {
    renderWithProviders(<LoginForm />);
    expect(screen.getByLabelText('Логин')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    renderWithProviders(<LoginForm />);
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    await waitFor(() => {
      expect(screen.getByText('Введите логин')).toBeInTheDocument();
    });
  });

  it('logs in successfully with valid credentials', async () => {
    renderWithProviders(<LoginForm />, { route: '/login' });
    await userEvent.type(screen.getByLabelText('Логин'), 'ivanov');
    await userEvent.type(screen.getByLabelText('Пароль'), 'test123');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => {
      expect(useAuthStore.getState().user).toBeTruthy();
      expect(useAuthStore.getState().user!.login).toBe('ivanov');
    });
  });

  it('shows error on invalid credentials', async () => {
    renderWithProviders(<LoginForm />, { route: '/login' });
    await userEvent.type(screen.getByLabelText('Логин'), 'wrong');
    await userEvent.type(screen.getByLabelText('Пароль'), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => {
      expect(screen.getByText('Неверный логин или пароль')).toBeInTheDocument();
    });
  });
});
