import { get, post, put } from './client';
import type { Teacher } from '@/types';
import type { TeacherFormData } from '@/lib/validators';

export function getTeachers() {
  return get<Teacher[]>('/teachers');
}

export function getTeacher(id: string) {
  return get<Teacher>(`/teachers/${id}`);
}

export function createTeacher(data: TeacherFormData) {
  return post<Teacher>('/teachers', data);
}

export function updateTeacher(id: string, data: TeacherFormData) {
  return put<Teacher>(`/teachers/${id}`, data);
}
