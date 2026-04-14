import { get, post } from './client';
import type { User, Invite } from '@/types';

export function getStudents() {
  return get<User[]>('/group/students');
}

export function createInvite(invitedName: string) {
  return post<Invite>('/group/invite', { invitedName });
}
