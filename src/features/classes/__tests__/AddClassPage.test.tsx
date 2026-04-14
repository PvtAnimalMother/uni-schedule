import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import AddClassPage from '../pages/AddClassPage';
import { useAuthStore } from '@/stores/authStore';
import { Routes, Route } from 'react-router-dom';

function renderAddClassPage() {
  return renderWithProviders(
    <Routes>
      <Route path="/sessions/:id/classes/new" element={<AddClassPage />} />
    </Routes>,
    { route: '/sessions/session-001/classes/new?date=2026-04-05' },
  );
}

describe('AddClassPage', () => {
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
    renderAddClassPage();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Новая пара' })).toBeInTheDocument();
    });
  });

  it('loads subjects into form', async () => {
    renderAddClassPage();
    await waitFor(() => {
      expect(screen.getByLabelText('Предмет')).toBeInTheDocument();
    });
  });

  it('pre-fills date from query param', async () => {
    renderAddClassPage();
    await waitFor(() => {
      const dateInput = screen.getByLabelText('Дата') as HTMLInputElement;
      expect(dateInput.value).toBe('2026-04-05');
    });
  });
});
