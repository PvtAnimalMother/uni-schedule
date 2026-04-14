import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { ClassItem } from '../components/ClassItem';
import type { Class, Subject } from '@/types';

const cls: Class = {
  id: 'class-001',
  groupId: 'group-001',
  sessionId: 'session-001',
  subjectId: 'subject-001',
  date: '2026-04-01',
  startTime: '09:00',
  endTime: '10:30',
  room: 'каб. 305',
  type: 'lecture',
  status: 'active',
};

const subject: Subject = {
  id: 'subject-001',
  groupId: 'group-001',
  teacherId: 'teacher-001',
  name: 'Математический анализ',
};

describe('ClassItem', () => {
  it('renders class info', () => {
    renderWithProviders(<ClassItem cls={cls} subject={subject} />);
    expect(screen.getByText('Математический анализ')).toBeInTheDocument();
    expect(screen.getByText('09:00–10:30')).toBeInTheDocument();
    expect(screen.getByText('каб. 305')).toBeInTheDocument();
    expect(screen.getByText('Лекция')).toBeInTheDocument();
  });

  it('shows cancelled badge and strikethrough when cancelled', () => {
    const cancelled = { ...cls, status: 'cancelled' as const };
    renderWithProviders(<ClassItem cls={cancelled} subject={subject} />);
    expect(screen.getByText('Отменена')).toBeInTheDocument();
    const name = screen.getByText('Математический анализ');
    expect(name.className).toContain('line-through');
  });

  it('shows type badges correctly', () => {
    const exam = { ...cls, type: 'exam' as const };
    renderWithProviders(<ClassItem cls={exam} subject={subject} />);
    expect(screen.getByText('Экзамен')).toBeInTheDocument();
  });
});
