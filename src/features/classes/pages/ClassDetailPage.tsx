import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Card } from '@/components/Card';
import { useClass, useCancelClass, useDeleteClass } from '../hooks/useClasses';
import { getSubjects } from '@/api/subjects';
import { getTeachers } from '@/api/teachers';
import { getNotes } from '@/api/notes';
import { NoteCard } from '@/features/notes/components/NoteCard';
import { NoteForm } from '@/features/notes/components/NoteForm';
import { useCreateNote, useDeleteNote } from '@/features/notes/hooks/useNotes';
import { typeLabels, typeColors, classStatusLabels } from '@/lib/constants';
import { formatDateFull } from '@/lib/dates';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';
import { useAuthStore } from '@/stores/authStore';

export default function ClassDetailPage() {
  const { user } = useRequireAuth();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentUserId = useAuthStore((s) => s.user?.id);

  const { data: cls, isLoading } = useClass(id!);
  const { data: subjects } = useQuery({
    queryKey: ['subjects'],
    queryFn: getSubjects,
  });
  const { data: teachers } = useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
  });
  const { data: notes } = useQuery({
    queryKey: ['notes', { class_id: id }],
    queryFn: () => getNotes({ class_id: id }),
    enabled: !!id,
  });

  const cancel = useCancelClass();
  const remove = useDeleteClass();
  const createNote = useCreateNote(id!);
  const deleteNote = useDeleteNote(id!);

  if (isLoading || !cls) return <LoadingSpinner />;
  if (!user) return null;

  const subject = subjects?.find((s) => s.id === cls.subjectId);
  const teacher = teachers?.find((t) => t.id === subject?.teacherId);
  const isCancelled = cls.status === 'cancelled';

  return (
    <PageShell title={subject?.name ?? 'Пара'} backTo={`/sessions/${cls.sessionId}`}>
      <div className="flex flex-col gap-4">
        <Card>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={typeColors[cls.type]}>
                {typeLabels[cls.type]}
              </Badge>
              {isCancelled && (
                <Badge className="bg-red-500/20 text-red-400">
                  {classStatusLabels.cancelled}
                </Badge>
              )}
            </div>
            <p className="text-sm text-text-muted">
              {formatDateFull(cls.date)} · {cls.startTime}–{cls.endTime}
            </p>
            <p className="text-sm text-text-muted">Кабинет: {cls.room}</p>
            {subject && (
              <p
                className="text-sm text-primary cursor-pointer hover:underline"
                onClick={() => navigate(`/subjects/${subject.id}`)}
              >
                {subject.name}
              </p>
            )}
            {teacher && (
              <p
                className="text-sm text-primary cursor-pointer hover:underline"
                onClick={() => navigate(`/teachers/${teacher.id}`)}
              >
                {teacher.name}
              </p>
            )}
          </div>
        </Card>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => cancel.mutate(cls.id)}
          >
            {isCancelled ? 'Восстановить' : 'Отменить'}
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => remove.mutate(cls.id)}
          >
            Удалить
          </Button>
        </div>

        <div>
          <h2 className="text-base font-semibold text-text mb-3">Заметки</h2>
          <div className="flex flex-col gap-2 mb-4">
            {notes?.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                isAuthor={note.createdBy === currentUserId}
                onDelete={() => deleteNote.mutate(note.id)}
              />
            ))}
          </div>
          <NoteForm
            onSubmit={(data) => createNote.mutate(data)}
            isPending={createNote.isPending}
          />
        </div>
      </div>
    </PageShell>
  );
}
