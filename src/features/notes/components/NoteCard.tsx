import { Trash2, Paperclip, Clock } from 'lucide-react';
import { Card } from '@/components/Card';
import { formatDate } from '@/lib/dates';
import type { Note } from '@/types';

interface NoteCardProps {
  note: Note;
  isAuthor: boolean;
  onDelete: () => void;
  authorName?: string;
}

export function NoteCard({ note, isAuthor, onDelete, authorName }: NoteCardProps) {
  return (
    <Card data-testid={`note-card-${note.id}`}>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-text">{note.text}</p>

        {note.deadline && (
          <div className="flex items-center gap-1 text-xs text-warning">
            <Clock size={12} />
            <span>Дедлайн: {formatDate(note.deadline)}</span>
          </div>
        )}

        {note.files.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {note.files.map((f) => (
              <span
                key={f.id}
                className="inline-flex items-center gap-1 rounded bg-card-hover px-2 py-0.5 text-xs text-text-muted"
              >
                <Paperclip size={10} />
                {f.fileName}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-text-muted">
            {authorName ?? note.createdBy}
          </span>
          {isAuthor && (
            <button
              onClick={onDelete}
              className="text-text-muted hover:text-danger transition-colors"
              aria-label="Удалить заметку"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
