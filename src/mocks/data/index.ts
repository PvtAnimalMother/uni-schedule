import { users as usersData } from './users';
import { groups as groupsData } from './groups';
import { sessions as sessionsData } from './sessions';
import { teachers as teachersData } from './teachers';
import { subjects as subjectsData } from './subjects';
import { classes as classesData } from './classes';
import { notes as notesData } from './notes';
import type {
  UserWithPassword,
  Group,
  Session,
  Teacher,
  Subject,
  Class,
  Note,
  Invite,
} from '@/types';

export interface MockDb {
  users: UserWithPassword[];
  groups: Group[];
  sessions: Session[];
  teachers: Teacher[];
  subjects: Subject[];
  classes: Class[];
  notes: Note[];
  invites: Invite[];
}

export function createMockDb(): MockDb {
  return {
    users: structuredClone(usersData),
    groups: structuredClone(groupsData),
    sessions: structuredClone(sessionsData),
    teachers: structuredClone(teachersData),
    subjects: structuredClone(subjectsData),
    classes: structuredClone(classesData),
    notes: structuredClone(notesData),
    invites: [],
  };
}

export let mockDb = createMockDb();

export function resetMockDb() {
  mockDb = createMockDb();
}
