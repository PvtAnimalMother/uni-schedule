import { useParams, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ClassForm } from '../components/ClassForm';
import { useCreateClass } from '../hooks/useClasses';
import { getSubjects } from '@/api/subjects';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function AddClassPage() {
  useRequireAuth();
  const { id: sessionId } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const date = searchParams.get('date') ?? '';

  const { data: subjects, isLoading } = useQuery({
    queryKey: ['subjects'],
    queryFn: getSubjects,
  });

  const create = useCreateClass(sessionId!);

  if (isLoading) return <LoadingSpinner />;

  return (
    <PageShell title="Новая пара" backTo={`/sessions/${sessionId}`}>
      <ClassForm
        subjects={subjects ?? []}
        defaultValues={{ date }}
        onSubmit={(data) =>
          create.mutate({
            ...data,
            sessionId: sessionId!,
            status: 'active',
          })
        }
        isPending={create.isPending}
      />
    </PageShell>
  );
}
