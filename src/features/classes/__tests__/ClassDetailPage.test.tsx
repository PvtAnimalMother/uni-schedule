import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import ClassDetailPage from '../pages/ClassDetailPage';
import { useAuthStore } from '@/stores/authStore';
import { Routes, Route } from 'react-router-dom';
import { mockDb } from '@/mocks/data';

function renderClassPage(id: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/classes/:id" element={<ClassDetailPage />} />
    </Routes>,
    { route: `/classes/${id}` },
  );
}

describe('ClassDetailPage', () => {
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

  it('loads and shows class details', async () => {
    const cls = mockDb.classes[0];
    renderClassPage(cls.id);
    await waitFor(() => {
      expect(screen.getByText(/Кабинет:/)).toBeInTheDocument();
    });
  });

  it('shows class type badge', async () => {
    const cls = mockDb.classes[0];
    renderClassPage(cls.id);
    await waitFor(() => {
      expect(screen.getByText('Лекция')).toBeInTheDocument();
    });
  });

  it('shows cancel and delete buttons', async () => {
    const cls = mockDb.classes[0];
    renderClassPage(cls.id);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Отменить' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Удалить' })).toBeInTheDocument();
    });
  });

  it('shows notes section', async () => {
    const cls = mockDb.classes[0];
    renderClassPage(cls.id);
    await waitFor(() => {
      expect(screen.getByText('Заметки')).toBeInTheDocument();
    });
  });
});
