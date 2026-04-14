import type { ClassType, ClassStatus, SessionStatus } from '@/types';

export const typeLabels: Record<ClassType, string> = {
  lecture: 'Лекция',
  practice: 'Практика',
  exam: 'Экзамен',
  credit: 'Зачёт',
};

export const typeColors: Record<ClassType, string> = {
  lecture: 'bg-indigo-500/20 text-indigo-400',
  practice: 'bg-amber-500/20 text-amber-400',
  exam: 'bg-red-500/20 text-red-400',
  credit: 'bg-green-500/20 text-green-400',
};

export const statusLabels: Record<SessionStatus, string> = {
  future: 'Будущая',
  current: 'Текущая',
  past: 'Прошедшая',
};

export const statusColors: Record<SessionStatus, string> = {
  future: 'bg-indigo-500/20 text-indigo-400',
  current: 'bg-green-500/20 text-green-400',
  past: 'bg-zinc-500/20 text-zinc-400',
};

export const classStatusLabels: Record<ClassStatus, string> = {
  active: 'Активна',
  cancelled: 'Отменена',
};

export const routes = {
  login: '/login',
  register: '/register/:token',
  sessions: '/sessions',
  sessionsNew: '/sessions/new',
  session: '/sessions/:id',
  addClass: '/sessions/:id/classes/new',
  classDetail: '/classes/:id',
  subjects: '/subjects',
  subjectsNew: '/subjects/new',
  subject: '/subjects/:id',
  teachers: '/teachers',
  teachersNew: '/teachers/new',
  teacher: '/teachers/:id',
  group: '/group',
  admin: '/admin',
} as const;
