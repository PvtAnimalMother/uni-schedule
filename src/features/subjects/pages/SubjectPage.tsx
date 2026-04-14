import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { Card } from '@/components/Card';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Select } from '@/components/Select';
import { ClassItem } from '@/features/classes/components/ClassItem';
import { useSubject } from '../hooks/useSubjects';
import { getTeachers } from '@/api/teachers';
import { getClasses } from '@/api/classes';
import { getSessions } from '@/api/sessions';
import { sessionStatus } from '@/lib/dates';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function SubjectPage() {
  useRequireAuth();
  const { id } = useParams<{ id: string }>();
  const { data: subject, isLoading } = useSubject(id!);
  const { data: teachers } = useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
  });
  const { data: sessions } = useQuery({
    queryKey: ['sessions'],
    queryFn: getSessions,
  });

  const defaultSession =
    sessions?.find(
      (s) => sessionStatus(s.startDate, s.endDate) === 'current',
    ) ??
    sessions
      ?.filter((s) => sessionStatus(s.startDate, s.endDate) === 'past')
      .pop() ??
    sessions?.[0];

  const [selectedSession, setSelectedSession] = useState<string>('');
  const activeSessionId = selectedSession || defaultSession?.id || '';

  const { data: classes } = useQuery({
    queryKey: ['classes', { session_id: activeSessionId, subject_id: id }],
    queryFn: () =>
      getClasses({ session_id: activeSessionId, subject_id: id }),
    enabled: !!activeSessionId && !!id,
  });

  if (isLoading) return <LoadingSpinner />;
  if (!subject) return null;

  const teacher = teachers?.find((t) => t.id === subject.teacherId);

  return (
    <PageShell title={subject.name} backTo="/subjects">
      <div className="flex flex-col gap-4">
        <Card>
          <h3 className="font-medium text-text">{subject.name}</h3>
          {teacher && (
            <p className="text-sm text-text-muted mt-1">
              Преподаватель: {teacher.name}
            </p>
          )}
        </Card>

        {sessions && sessions.length > 0 && (
          <Select
            label="Сессия"
            options={sessions.map((s) => ({ value: s.id, label: s.name }))}
            value={activeSessionId}
            onChange={(e) => setSelectedSession(e.target.value)}
          />
        )}

        <div>
          <h2 className="text-base font-semibold text-text mb-3">Пары</h2>
          <div className="flex flex-col gap-2">
            {classes?.length ? (
              classes.map((cls) => (
                <ClassItem key={cls.id} cls={cls} subject={subject} />
              ))
            ) : (
              <p className="text-sm text-text-muted">Нет пар</p>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
