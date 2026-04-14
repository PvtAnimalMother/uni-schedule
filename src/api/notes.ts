import { get, post, put, del } from './client';
import type { Note } from '@/types';

interface GetNotesParams {
  class_id?: string;
  subject_id?: string;
}

export function getNotes(params?: GetNotesParams) {
  const searchParams = new URLSearchParams();
  if (params?.class_id) searchParams.set('class_id', params.class_id);
  if (params?.subject_id) searchParams.set('subject_id', params.subject_id);
  const qs = searchParams.toString();
  return get<Note[]>(`/notes${qs ? `?${qs}` : ''}`);
}

export function createNote(data: {
  classId: string;
  text: string;
  deadline: string | null;
}) {
  return post<Note>('/notes', data);
}

export function updateNote(
  id: string,
  data: { text: string; deadline: string | null },
) {
  return put<Note>(`/notes/${id}`, data);
}

export function deleteNote(id: string) {
  return del(`/notes/${id}`);
}
