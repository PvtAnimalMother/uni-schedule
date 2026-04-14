import { http, HttpResponse, delay } from 'msw';
import { mockDb } from './data';
import type { User } from '@/types';

const DELAY_MS = 150;
const JWT_SECRET = 'mock-jwt-secret';

function createToken(userId: string): string {
  return btoa(JSON.stringify({ userId, secret: JWT_SECRET }));
}

function getAuthUser(authHeader: string | null): User | null {
  if (!authHeader?.startsWith('Bearer ')) return null;
  try {
    const payload = JSON.parse(atob(authHeader.slice(7)));
    const user = mockDb.users.find((u) => u.id === payload.userId);
    if (!user) return null;
    const { password: _, ...rest } = user;
    return rest;
  } catch {
    return null;
  }
}

function unauthorized() {
  return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
}

function generateId(): string {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const handlers = [
  // Auth
  http.post('/api/auth/login', async ({ request }) => {
    await delay(DELAY_MS);
    const body = (await request.json()) as { login: string; password: string };
    const user = mockDb.users.find(
      (u) => u.login === body.login && u.password === body.password,
    );
    if (!user) {
      return HttpResponse.json(
        { message: 'Неверный логин или пароль' },
        { status: 401 },
      );
    }
    const { password: _, ...rest } = user;
    return HttpResponse.json({ accessToken: createToken(user.id), user: rest });
  }),

  // Sessions
  http.get('/api/sessions', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const sessions =
      auth.role === 'admin'
        ? mockDb.sessions
        : mockDb.sessions.filter((s) => s.groupId === auth.groupId);
    return HttpResponse.json(sessions);
  }),

  http.get('/api/sessions/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const session = mockDb.sessions.find((s) => s.id === params.id);
    if (!session)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    return HttpResponse.json(session);
  }),

  http.post('/api/sessions', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as {
      name: string;
      startDate: string;
      endDate: string;
    };
    const session = {
      id: generateId(),
      groupId: auth.groupId!,
      name: body.name,
      startDate: body.startDate,
      endDate: body.endDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockDb.sessions.push(session);
    return HttpResponse.json(session, { status: 201 });
  }),

  http.put('/api/sessions/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.sessions.findIndex((s) => s.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    const body = (await request.json()) as {
      name: string;
      startDate: string;
      endDate: string;
    };
    mockDb.sessions[idx] = {
      ...mockDb.sessions[idx],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    return HttpResponse.json(mockDb.sessions[idx]);
  }),

  // Classes
  http.get('/api/classes', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('session_id');
    const date = url.searchParams.get('date');
    const subjectId = url.searchParams.get('subject_id');
    let result = mockDb.classes.filter((c) => c.groupId === auth.groupId);
    if (sessionId) result = result.filter((c) => c.sessionId === sessionId);
    if (date) result = result.filter((c) => c.date === date);
    if (subjectId) result = result.filter((c) => c.subjectId === subjectId);
    return HttpResponse.json(result);
  }),

  http.get('/api/classes/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const cls = mockDb.classes.find((c) => c.id === params.id);
    if (!cls)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    return HttpResponse.json(cls);
  }),

  http.post('/api/classes', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as Omit<
      import('@/types').Class,
      'id' | 'groupId'
    >;
    const cls = { id: generateId(), groupId: auth.groupId!, ...body };
    mockDb.classes.push(cls);
    return HttpResponse.json(cls, { status: 201 });
  }),

  http.put('/api/classes/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.classes.findIndex((c) => c.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    const body = (await request.json()) as Partial<import('@/types').Class>;
    mockDb.classes[idx] = { ...mockDb.classes[idx], ...body };
    return HttpResponse.json(mockDb.classes[idx]);
  }),

  http.delete('/api/classes/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.classes.findIndex((c) => c.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    mockDb.classes.splice(idx, 1);
    return new HttpResponse(null, { status: 204 });
  }),

  http.patch('/api/classes/:id/cancel', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const cls = mockDb.classes.find((c) => c.id === params.id);
    if (!cls)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    cls.status = cls.status === 'cancelled' ? 'active' : 'cancelled';
    return HttpResponse.json(cls);
  }),

  // Subjects
  http.get('/api/subjects', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    return HttpResponse.json(
      mockDb.subjects.filter((s) => s.groupId === auth.groupId),
    );
  }),

  http.get('/api/subjects/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const subject = mockDb.subjects.find((s) => s.id === params.id);
    if (!subject)
      return HttpResponse.json({ message: 'Не найден' }, { status: 404 });
    return HttpResponse.json(subject);
  }),

  http.post('/api/subjects', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as { name: string; teacherId: string };
    const subject = { id: generateId(), groupId: auth.groupId!, ...body };
    mockDb.subjects.push(subject);
    return HttpResponse.json(subject, { status: 201 });
  }),

  http.put('/api/subjects/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.subjects.findIndex((s) => s.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найден' }, { status: 404 });
    const body = (await request.json()) as { name: string; teacherId: string };
    mockDb.subjects[idx] = { ...mockDb.subjects[idx], ...body };
    return HttpResponse.json(mockDb.subjects[idx]);
  }),

  // Teachers
  http.get('/api/teachers', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    return HttpResponse.json(
      mockDb.teachers.filter((t) => t.groupId === auth.groupId),
    );
  }),

  http.get('/api/teachers/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const teacher = mockDb.teachers.find((t) => t.id === params.id);
    if (!teacher)
      return HttpResponse.json({ message: 'Не найден' }, { status: 404 });
    return HttpResponse.json(teacher);
  }),

  http.post('/api/teachers', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as { name: string; contact: string };
    const teacher = { id: generateId(), groupId: auth.groupId!, ...body };
    mockDb.teachers.push(teacher);
    return HttpResponse.json(teacher, { status: 201 });
  }),

  http.put('/api/teachers/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.teachers.findIndex((t) => t.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найден' }, { status: 404 });
    const body = (await request.json()) as { name: string; contact: string };
    mockDb.teachers[idx] = { ...mockDb.teachers[idx], ...body };
    return HttpResponse.json(mockDb.teachers[idx]);
  }),

  // Notes
  http.get('/api/notes', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const url = new URL(request.url);
    const classId = url.searchParams.get('class_id');
    const subjectId = url.searchParams.get('subject_id');
    let result = mockDb.notes.filter((n) => n.groupId === auth.groupId);
    if (classId) result = result.filter((n) => n.classId === classId);
    if (subjectId) {
      const classIds = mockDb.classes
        .filter((c) => c.subjectId === subjectId)
        .map((c) => c.id);
      result = result.filter((n) => classIds.includes(n.classId));
    }
    return HttpResponse.json(result);
  }),

  http.post('/api/notes', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as {
      classId: string;
      text: string;
      deadline: string | null;
    };
    const note = {
      id: generateId(),
      groupId: auth.groupId!,
      classId: body.classId,
      createdBy: auth.id,
      text: body.text,
      deadline: body.deadline,
      files: [],
      createdAt: new Date().toISOString(),
    };
    mockDb.notes.push(note);
    return HttpResponse.json(note, { status: 201 });
  }),

  http.put('/api/notes/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.notes.findIndex((n) => n.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    if (mockDb.notes[idx].createdBy !== auth.id)
      return HttpResponse.json({ message: 'Доступ запрещён' }, { status: 403 });
    const body = (await request.json()) as {
      text: string;
      deadline: string | null;
    };
    mockDb.notes[idx] = { ...mockDb.notes[idx], ...body };
    return HttpResponse.json(mockDb.notes[idx]);
  }),

  http.delete('/api/notes/:id', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const idx = mockDb.notes.findIndex((n) => n.id === params.id);
    if (idx === -1)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    if (mockDb.notes[idx].createdBy !== auth.id)
      return HttpResponse.json({ message: 'Доступ запрещён' }, { status: 403 });
    mockDb.notes.splice(idx, 1);
    return new HttpResponse(null, { status: 204 });
  }),

  http.post('/api/notes/:id/files', async ({ request, params }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const note = mockDb.notes.find((n) => n.id === params.id);
    if (!note)
      return HttpResponse.json({ message: 'Не найдена' }, { status: 404 });
    const file = {
      id: generateId(),
      fileName: `file_${Date.now()}.pdf`,
      fileType: 'application/pdf',
      fileSize: Math.floor(Math.random() * 500000) + 10000,
    };
    note.files.push(file);
    return HttpResponse.json(file, { status: 201 });
  }),

  // Group
  http.get('/api/group/students', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const students = mockDb.users
      .filter((u) => u.groupId === auth.groupId && u.role === 'student')
      .map(({ password: _, ...u }) => u);
    return HttpResponse.json(students);
  }),

  http.post('/api/group/invite', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    const body = (await request.json()) as { invitedName: string };
    const token = Math.random().toString(36).slice(2, 10);
    const invite = {
      id: generateId(),
      groupId: auth.groupId!,
      token,
      invitedName: body.invitedName,
      createdBy: auth.id,
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    };
    mockDb.invites.push(invite);
    return HttpResponse.json(invite, { status: 201 });
  }),

  // Admin
  http.get('/api/admin/groups', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    if (auth.role !== 'admin')
      return HttpResponse.json({ message: 'Доступ запрещён' }, { status: 403 });
    return HttpResponse.json(mockDb.groups);
  }),

  http.post('/api/admin/groups', async ({ request }) => {
    await delay(DELAY_MS);
    const auth = getAuthUser(request.headers.get('Authorization'));
    if (!auth) return unauthorized();
    if (auth.role !== 'admin')
      return HttpResponse.json({ message: 'Доступ запрещён' }, { status: 403 });
    const body = (await request.json()) as { name: string };
    const group = { id: generateId(), name: body.name };
    mockDb.groups.push(group);
    return HttpResponse.json(group, { status: 201 });
  }),
];
