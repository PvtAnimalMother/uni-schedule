export type ClassType = 'lecture' | 'practice' | 'exam' | 'credit';
export type ClassStatus = 'active' | 'cancelled';
export type UserRole = 'student' | 'admin';
export type SessionStatus = 'future' | 'current' | 'past';

export interface User {
  id: string;
  groupId: string | null;
  name: string;
  login: string;
  contact: string;
  role: UserRole;
}

export interface UserWithPassword extends User {
  password: string;
}

export interface Group {
  id: string;
  name: string;
}

export interface Session {
  id: string;
  groupId: string;
  name: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Teacher {
  id: string;
  groupId: string;
  name: string;
  contact: string;
}

export interface Subject {
  id: string;
  groupId: string;
  teacherId: string;
  name: string;
}

export interface Class {
  id: string;
  groupId: string;
  sessionId: string;
  subjectId: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string;
  type: ClassType;
  status: ClassStatus;
}

export interface Note {
  id: string;
  groupId: string;
  classId: string;
  createdBy: string;
  text: string;
  deadline: string | null;
  files: NoteFile[];
  createdAt: string;
}

export interface NoteFile {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
}

export interface Invite {
  id: string;
  groupId: string;
  token: string;
  invitedName: string;
  createdBy: string;
  expiresAt: string;
}
