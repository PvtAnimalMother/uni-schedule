import { get, post } from './client';
import type { Group } from '@/types';

export function getGroups() {
  return get<Group[]>('/admin/groups');
}

export function createGroup(name: string) {
  return post<Group>('/admin/groups', { name });
}
