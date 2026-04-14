import type { Note } from '@/types';

export const notes: Note[] = [
  {
    id: 'note-001',
    groupId: 'group-001',
    classId: 'class-001',
    createdBy: 'student-001',
    text: 'Подготовить конспект по главам 5–7. Обратить внимание на теоремы Коши и Лагранжа.',
    deadline: '2026-04-10',
    files: [
      {
        id: 'file-001',
        fileName: 'teoremy.pdf',
        fileType: 'application/pdf',
        fileSize: 245000,
      },
    ],
    createdAt: '2026-04-01T10:35:00Z',
  },
  {
    id: 'note-002',
    groupId: 'group-001',
    classId: 'class-001',
    createdBy: 'student-002',
    text: 'Фото с доски — формулы для подготовки к экзамену',
    deadline: null,
    files: [
      {
        id: 'file-002',
        fileName: 'doska_foto.jpg',
        fileType: 'image/jpeg',
        fileSize: 1800000,
      },
    ],
    createdAt: '2026-04-01T10:40:00Z',
  },
  {
    id: 'note-003',
    groupId: 'group-001',
    classId: 'class-010',
    createdBy: 'student-001',
    text: 'Лабораторная работа №3: реализовать сортировки (пузырьком, вставками, быструю). Сдать на следующей практике.',
    deadline: '2026-04-15',
    files: [
      {
        id: 'file-003',
        fileName: 'lab3_zadanie.pdf',
        fileType: 'application/pdf',
        fileSize: 120000,
      },
    ],
    createdAt: '2026-04-02T10:35:00Z',
  },
  {
    id: 'note-004',
    groupId: 'group-001',
    classId: 'class-003',
    createdBy: 'student-003',
    text: 'Нормализация БД: 1НФ, 2НФ, 3НФ, НФБК. Будет на экзамене.',
    deadline: '2026-04-21',
    files: [],
    createdAt: '2026-04-03T10:35:00Z',
  },
  {
    id: 'note-005',
    groupId: 'group-001',
    classId: 'class-011',
    createdBy: 'student-001',
    text: 'SQL-запросы для практики. Выполнить SELECT, JOIN, GROUP BY.',
    deadline: '2026-04-11',
    files: [
      {
        id: 'file-004',
        fileName: 'tasks_sql.docx',
        fileType:
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        fileSize: 45000,
      },
      {
        id: 'file-005',
        fileName: 'schema.png',
        fileType: 'image/png',
        fileSize: 350000,
      },
    ],
    createdAt: '2026-04-04T12:35:00Z',
  },
  {
    id: 'note-006',
    groupId: 'group-001',
    classId: 'class-012',
    createdBy: 'student-002',
    text: 'Настроить виртуальную сеть в Packet Tracer. Скачать файл проекта.',
    deadline: '2026-04-16',
    files: [
      {
        id: 'file-006',
        fileName: 'network_lab.pkt',
        fileType: 'application/octet-stream',
        fileSize: 89000,
      },
    ],
    createdAt: '2026-04-09T15:35:00Z',
  },
  {
    id: 'note-007',
    groupId: 'group-001',
    classId: 'class-013',
    createdBy: 'student-004',
    text: 'Написать скрипт на Bash для автоматизации бэкапа. Минимум 50 строк.',
    deadline: '2026-04-18',
    files: [],
    createdAt: '2026-04-11T10:35:00Z',
  },
  {
    id: 'note-008',
    groupId: 'group-001',
    classId: 'class-015',
    createdBy: 'student-001',
    text: 'Список вопросов к экзамену — 40 вопросов. Практическая часть: 2 задачи.',
    deadline: '2026-04-17',
    files: [
      {
        id: 'file-007',
        fileName: 'voprosy_exam.pdf',
        fileType: 'application/pdf',
        fileSize: 180000,
      },
    ],
    createdAt: '2026-04-18T09:05:00Z',
  },
];
