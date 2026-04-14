import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { CalendarDay } from '../components/CalendarDay';

const subjects = [
  { id: 's1', groupId: 'g1', teacherId: 't1', name: 'Математика' },
];

const classes = [
  {
    id: 'c1',
    groupId: 'g1',
    sessionId: 'ses1',
    subjectId: 's1',
    date: '2026-04-01',
    startTime: '09:00',
    endTime: '10:30',
    room: '305',
    type: 'lecture' as const,
    status: 'active' as const,
  },
  {
    id: 'c2',
    groupId: 'g1',
    sessionId: 'ses1',
    subjectId: 's1',
    date: '2026-04-01',
    startTime: '11:00',
    endTime: '12:30',
    room: '412',
    type: 'practice' as const,
    status: 'cancelled' as const,
  },
];

describe('CalendarDay', () => {
  it('renders date', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={[]} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('1 апреля')).toBeInTheDocument();
  });

  it('shows "Нет пар" when empty', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={[]} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('Нет пар')).toBeInTheDocument();
  });

  it('renders classes with times', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={classes} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('09:00–10:30')).toBeInTheDocument();
    expect(screen.getByText('11:00–12:30')).toBeInTheDocument();
  });

  it('shows subject name', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={classes} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getAllByText('Математика')).toHaveLength(2);
  });

  it('shows type badges', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={classes} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('Лекция')).toBeInTheDocument();
    expect(screen.getByText('Практика')).toBeInTheDocument();
  });

  it('shows cancelled badge', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={classes} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('Отменена')).toBeInTheDocument();
  });

  it('shows weekday short name', () => {
    renderWithProviders(
      <CalendarDay date="2026-04-01" classes={[]} subjects={subjects} sessionId="ses1" />,
    );
    expect(screen.getByText('Ср')).toBeInTheDocument();
  });
});
