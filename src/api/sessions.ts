import { get, post, put } from './client';
import type { Session } from '@/types';
import type { SessionFormData } from '@/lib/validators';

export function getSessions() {
  return get<Session[]>('/sessions');
}

export function getSession(id: string) {
  return get<Session>(`/sessions/${id}`);
}

export function createSession(data: SessionFormData) {
  return post<Session>('/sessions', data);
}

export function updateSession(id: string, data: SessionFormData) {
  return put<Session>(`/sessions/${id}`, data);
}
