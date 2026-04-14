import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import TeacherPage from '../pages/TeacherPage';
import { useAuthStore } from '@/stores/authStore';
import { Routes, Route } from 'react-router-dom';

function renderTeacherPage(id: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/teachers/:id" element={<TeacherPage />} />
    </Routes>,
    { route: `/teachers/${id}` },
  );
}

describe('TeacherPage', () => {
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

  it('loads and shows teacher name in heading', async () => {
    renderTeacherPage('teacher-001');
    await waitFor(() => {
      expect(screen.getAllByText('Белов Андрей Викторович').length).toBeGreaterThanOrEqual(1);
    });
  });

  it('shows teacher contact', async () => {
    renderTeacherPage('teacher-001');
    await waitFor(() => {
      expect(screen.getByText('belov@uni.edu')).toBeInTheDocument();
    });
  });

  it('shows subjects section', async () => {
    renderTeacherPage('teacher-001');
    await waitFor(() => {
      expect(screen.getByText('Предметы')).toBeInTheDocument();
    });
  });

  it('shows linked subjects', async () => {
    renderTeacherPage('teacher-001');
    await waitFor(() => {
      expect(screen.getByText('Математический анализ')).toBeInTheDocument();
    });
  });
});
