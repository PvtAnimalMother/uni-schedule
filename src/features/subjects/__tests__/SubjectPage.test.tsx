import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import SubjectPage from '../pages/SubjectPage';
import { useAuthStore } from '@/stores/authStore';
import { Routes, Route } from 'react-router-dom';

function renderSubjectPage(id: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/subjects/:id" element={<SubjectPage />} />
    </Routes>,
    { route: `/subjects/${id}` },
  );
}

describe('SubjectPage', () => {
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

  it('loads and shows subject name in heading', async () => {
    renderSubjectPage('subject-001');
    await waitFor(() => {
      expect(screen.getAllByText('Математический анализ').length).toBeGreaterThanOrEqual(1);
    });
  });

  it('shows teacher name', async () => {
    renderSubjectPage('subject-001');
    await waitFor(() => {
      expect(screen.getByText(/Преподаватель: Белов Андрей Викторович/)).toBeInTheDocument();
    });
  });

  it('shows classes section', async () => {
    renderSubjectPage('subject-001');
    await waitFor(() => {
      expect(screen.getByText('Пары')).toBeInTheDocument();
    });
  });
});
