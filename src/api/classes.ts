import { get, post, put, patch, del } from './client';
import type { Class } from '@/types';

interface GetClassesParams {
  session_id?: string;
  date?: string;
  subject_id?: string;
}

export function getClasses(params?: GetClassesParams) {
  const searchParams = new URLSearchParams();
  if (params?.session_id) searchParams.set('session_id', params.session_id);
  if (params?.date) searchParams.set('date', params.date);
  if (params?.subject_id) searchParams.set('subject_id', params.subject_id);
  const qs = searchParams.toString();
  return get<Class[]>(`/classes${qs ? `?${qs}` : ''}`);
}

export function getClass(id: string) {
  return get<Class>(`/classes/${id}`);
}

export function createClass(
  data: Omit<Class, 'id' | 'groupId'>,
) {
  return post<Class>('/classes', data);
}

export function updateClass(id: string, data: Partial<Class>) {
  return put<Class>(`/classes/${id}`, data);
}

export function deleteClass(id: string) {
  return del(`/classes/${id}`);
}

export function cancelClass(id: string) {
  return patch<Class>(`/classes/${id}/cancel`);
}
