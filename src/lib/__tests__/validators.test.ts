import { describe, it, expect } from 'vitest';
import {
  sessionSchema,
  classSchema,
  noteSchema,
  subjectSchema,
  teacherSchema,
  loginSchema,
} from '@/lib/validators';

describe('validators', () => {
  describe('sessionSchema', () => {
    it('accepts valid data', () => {
      const result = sessionSchema.safeParse({
        name: 'Сессия',
        startDate: '2026-04-01',
        endDate: '2026-04-25',
      });
      expect(result.success).toBe(true);
    });

    it('rejects empty name', () => {
      const result = sessionSchema.safeParse({
        name: '',
        startDate: '2026-04-01',
        endDate: '2026-04-25',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('classSchema', () => {
    it('accepts valid data', () => {
      const result = classSchema.safeParse({
        subjectId: 'subject-001',
        date: '2026-04-01',
        startTime: '09:00',
        endTime: '10:30',
        room: 'каб. 305',
        type: 'lecture',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid type', () => {
      const result = classSchema.safeParse({
        subjectId: 'subject-001',
        date: '2026-04-01',
        startTime: '09:00',
        endTime: '10:30',
        room: 'каб. 305',
        type: 'invalid',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('noteSchema', () => {
    it('accepts valid data with deadline', () => {
      const result = noteSchema.safeParse({
        text: 'Заметка',
        deadline: '2026-04-10',
      });
      expect(result.success).toBe(true);
    });

    it('accepts null deadline', () => {
      const result = noteSchema.safeParse({
        text: 'Заметка',
        deadline: null,
      });
      expect(result.success).toBe(true);
    });
  });

  describe('subjectSchema', () => {
    it('rejects empty name', () => {
      const result = subjectSchema.safeParse({
        name: '',
        teacherId: 'teacher-001',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('teacherSchema', () => {
    it('accepts valid data', () => {
      const result = teacherSchema.safeParse({
        name: 'Иванов И.И.',
        contact: 'ivanov@uni.edu',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('loginSchema', () => {
    it('rejects empty login', () => {
      const result = loginSchema.safeParse({ login: '', password: 'test' });
      expect(result.success).toBe(false);
    });
  });
});
