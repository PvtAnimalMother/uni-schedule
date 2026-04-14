import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { CalendarDay } from '../components/CalendarDay';
import { useSession } from '../hooks/useSessions';
import { getClasses } from '@/api/classes';
import { getSubjects } from '@/api/subjects';
import { daysBetween } from '@/lib/dates';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function SessionPage() {
  useRequireAuth();
  const { id } = useParams<{ id: string }>();
  const { data: session, isLoading: sessionLoading } = useSession(id!);
  const { data: classes, isLoading: classesLoading } = useQuery({
    queryKey: ['classes', { session_id: id }],
    queryFn: () => getClasses({ session_id: id }),
    enabled: !!id,
  });
  const { data: subjects } = useQuery({
    queryKey: ['subjects'],
    queryFn: getSubjects,
  });

  if (sessionLoading || classesLoading) return <LoadingSpinner />;
  if (!session) return null;

  const days = daysBetween(session.startDate, session.endDate);

  return (
    <PageShell title={session.name} backTo="/sessions">
      <div className="flex flex-col gap-3">
        {days.map((date) => (
          <CalendarDay
            key={date}
            date={date}
            classes={(classes ?? []).filter((c) => c.date === date)}
            subjects={subjects ?? []}
            sessionId={session.id}
          />
        ))}
      </div>
    </PageShell>
  );
}
