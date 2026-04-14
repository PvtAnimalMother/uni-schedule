import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { SessionCard } from '../components/SessionCard';
import type { Session } from '@/types';

const session: Session = {
  id: 'session-001',
  groupId: 'group-001',
  name: 'Весенняя сессия 2026',
  startDate: '2026-04-01',
  endDate: '2026-04-25',
  createdAt: '2026-03-01T10:00:00Z',
  updatedAt: '2026-03-01T10:00:00Z',
};

describe('SessionCard', () => {
  it('renders session name and dates', () => {
    renderWithProviders(<SessionCard session={session} />);
    expect(screen.getByText('Весенняя сессия 2026')).toBeInTheDocument();
    expect(screen.getByText('1 апреля — 25 апреля')).toBeInTheDocument();
  });

  it('shows status badge', () => {
    renderWithProviders(<SessionCard session={session} />);
    expect(screen.getByText('Текущая')).toBeInTheDocument();
  });

  it('shows future status for future session', () => {
    const futureSession = {
      ...session,
      startDate: '2027-04-01',
      endDate: '2027-04-25',
    };
    renderWithProviders(<SessionCard session={futureSession} />);
    expect(screen.getByText('Будущая')).toBeInTheDocument();
  });
});
