import { get, post, put } from './client';
import type { Subject } from '@/types';
import type { SubjectFormData } from '@/lib/validators';

export function getSubjects() {
  return get<Subject[]>('/subjects');
}

export function getSubject(id: string) {
  return get<Subject>(`/subjects/${id}`);
}

export function createSubject(data: SubjectFormData) {
  return post<Subject>('/subjects', data);
}

export function updateSubject(id: string, data: SubjectFormData) {
  return put<Subject>(`/subjects/${id}`, data);
}
