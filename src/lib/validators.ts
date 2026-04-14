import { z } from 'zod/v4';

export const sessionSchema = z.object({
  name: z.string().min(1, 'Название обязательно'),
  startDate: z.string().min(1, 'Дата начала обязательна'),
  endDate: z.string().min(1, 'Дата окончания обязательна'),
});

export const classSchema = z.object({
  subjectId: z.string().min(1, 'Выберите предмет'),
  date: z.string().min(1, 'Дата обязательна'),
  startTime: z.string().min(1, 'Время начала обязательно'),
  endTime: z.string().min(1, 'Время окончания обязательно'),
  room: z.string().min(1, 'Кабинет обязателен'),
  type: z.enum(['lecture', 'practice', 'exam', 'credit']),
});

export const noteSchema = z.object({
  text: z.string().min(1, 'Текст заметки обязателен'),
  deadline: z.string().nullable(),
});

export const subjectSchema = z.object({
  name: z.string().min(1, 'Название обязательно'),
  teacherId: z.string().min(1, 'Выберите преподавателя'),
});

export const teacherSchema = z.object({
  name: z.string().min(1, 'ФИО обязательно'),
  contact: z.string().min(1, 'Контакт обязателен'),
});

export const loginSchema = z.object({
  login: z.string().min(1, 'Введите логин'),
  password: z.string().min(1, 'Введите пароль'),
});

export const groupSchema = z.object({
  name: z.string().min(1, 'Название группы обязательно'),
});

export const inviteSchema = z.object({
  invitedName: z.string().min(1, 'Введите имя студента'),
});

export type SessionFormData = z.infer<typeof sessionSchema>;
export type ClassFormData = z.infer<typeof classSchema>;
export type NoteFormData = z.infer<typeof noteSchema>;
export type SubjectFormData = z.infer<typeof subjectSchema>;
export type TeacherFormData = z.infer<typeof teacherSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type GroupFormData = z.infer<typeof groupSchema>;
export type InviteFormData = z.infer<typeof inviteSchema>;
