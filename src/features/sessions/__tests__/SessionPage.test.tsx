import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import SessionPage from '../pages/SessionPage';
import { useAuthStore } from '@/stores/authStore';
import { Routes, Route } from 'react-router-dom';

function renderSessionPage(id: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/sessions/:id" element={<SessionPage />} />
    </Routes>,
    { route: `/sessions/${id}` },
  );
}

describe('SessionPage', () => {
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

  it('loads and shows session name as title', async () => {
    renderSessionPage('session-001');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Весенняя сессия 2026' })).toBeInTheDocument();
    });
  });

  it('shows calendar days', async () => {
    renderSessionPage('session-001');
    await waitFor(() => {
      expect(screen.getByText('1 апреля')).toBeInTheDocument();
    });
  });

  it('shows classes on calendar days', async () => {
    renderSessionPage('session-001');
    await waitFor(() => {
      expect(screen.getAllByText('Математический анализ').length).toBeGreaterThan(0);
    });
  });
});
