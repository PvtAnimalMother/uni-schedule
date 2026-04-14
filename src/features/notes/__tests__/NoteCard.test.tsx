import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/utils';
import { NoteCard } from '../components/NoteCard';
import type { Note } from '@/types';

const note: Note = {
  id: 'note-001',
  groupId: 'group-001',
  classId: 'class-001',
  createdBy: 'student-001',
  text: 'Подготовить конспект по главам 5–7.',
  deadline: '2026-04-10',
  files: [
    { id: 'f1', fileName: 'teoremy.pdf', fileType: 'application/pdf', fileSize: 245000 },
  ],
  createdAt: '2026-04-01T10:35:00Z',
};

describe('NoteCard', () => {
  it('renders note text', () => {
    renderWithProviders(
      <NoteCard note={note} isAuthor={false} onDelete={vi.fn()} />,
    );
    expect(screen.getByText('Подготовить конспект по главам 5–7.')).toBeInTheDocument();
  });

  it('renders deadline', () => {
    renderWithProviders(
      <NoteCard note={note} isAuthor={false} onDelete={vi.fn()} />,
    );
    expect(screen.getByText(/10 апреля/)).toBeInTheDocument();
  });

  it('renders files', () => {
    renderWithProviders(
      <NoteCard note={note} isAuthor={false} onDelete={vi.fn()} />,
    );
    expect(screen.getByText('teoremy.pdf')).toBeInTheDocument();
  });

  it('shows delete button only for author', () => {
    const { rerender } = renderWithProviders(
      <NoteCard note={note} isAuthor={false} onDelete={vi.fn()} />,
    );
    expect(screen.queryByLabelText('Удалить заметку')).not.toBeInTheDocument();

    rerender(
      <NoteCard note={note} isAuthor={true} onDelete={vi.fn()} />,
    );
    expect(screen.getByLabelText('Удалить заметку')).toBeInTheDocument();
  });

  it('calls onDelete when delete clicked', async () => {
    const onDelete = vi.fn();
    renderWithProviders(
      <NoteCard note={note} isAuthor={true} onDelete={onDelete} />,
    );
    await userEvent.click(screen.getByLabelText('Удалить заметку'));
    expect(onDelete).toHaveBeenCalledOnce();
  });
});
