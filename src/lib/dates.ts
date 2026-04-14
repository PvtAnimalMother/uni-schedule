import type { SessionStatus } from '@/types';

const WEEKDAYS = [
  'Воскресенье',
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
];

const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function formatDateFull(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateRange(start: string, end: string): string {
  return `${formatDate(start)} — ${formatDate(end)}`;
}

export function daysBetween(start: string, end: string): string[] {
  const result: string[] = [];
  const current = new Date(start + 'T00:00:00');
  const endDate = new Date(end + 'T00:00:00');

  while (current <= endDate) {
    result.push(toISO(current));
    current.setDate(current.getDate() + 1);
  }
  return result;
}

export function sessionStatus(
  startDate: string,
  endDate: string,
  today?: string,
): SessionStatus {
  const now = today ?? toISO(new Date());
  if (now < startDate) return 'future';
  if (now > endDate) return 'past';
  return 'current';
}

export function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekday(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return WEEKDAYS[d.getDay()];
}

export function getWeekdayShort(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return WEEKDAYS_SHORT[d.getDay()];
}

export function isToday(dateStr: string): boolean {
  return dateStr === toISO(new Date());
}
