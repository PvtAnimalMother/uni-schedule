import { describe, it, expect } from 'vitest';
import {
  formatDate,
  formatDateRange,
  daysBetween,
  sessionStatus,
  toISO,
  getWeekday,
} from '@/lib/dates';

describe('dates', () => {
  it('formatDate returns day + month', () => {
    expect(formatDate('2026-04-01')).toBe('1 апреля');
    expect(formatDate('2026-12-25')).toBe('25 декабря');
  });

  it('formatDateRange returns formatted range', () => {
    expect(formatDateRange('2026-04-01', '2026-04-25')).toBe(
      '1 апреля — 25 апреля',
    );
  });

  it('daysBetween returns all days inclusive', () => {
    const days = daysBetween('2026-04-01', '2026-04-03');
    expect(days).toEqual(['2026-04-01', '2026-04-02', '2026-04-03']);
  });

  it('daysBetween single day', () => {
    expect(daysBetween('2026-04-01', '2026-04-01')).toEqual(['2026-04-01']);
  });

  it('sessionStatus: future', () => {
    expect(sessionStatus('2026-05-01', '2026-05-25', '2026-04-01')).toBe(
      'future',
    );
  });

  it('sessionStatus: current', () => {
    expect(sessionStatus('2026-04-01', '2026-04-25', '2026-04-11')).toBe(
      'current',
    );
  });

  it('sessionStatus: past', () => {
    expect(sessionStatus('2026-03-01', '2026-03-25', '2026-04-01')).toBe(
      'past',
    );
  });

  it('toISO formats date correctly', () => {
    const d = new Date(2026, 3, 1);
    expect(toISO(d)).toBe('2026-04-01');
  });

  it('getWeekday returns Russian weekday', () => {
    expect(getWeekday('2026-04-01')).toBe('Среда');
    expect(getWeekday('2026-04-05')).toBe('Воскресенье');
  });
});
